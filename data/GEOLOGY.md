# Rock kinds of South Asia (data/geology.js)

`data/geology.js` shades the ground by the kind of rock it is made of, in children's words. It is made by
`tools/build-geology.mjs`; do not edit it by hand.

| kind       | grown-up word                     | colour used in the preview |
|------------|-----------------------------------|----------------------------|
| `fire`     | igneous (lava, granite)           | red                        |
| `water`    | sedimentary (layered rock)        | blue                       |
| `squeezed` | metamorphic (gneiss, schist)      | purple                     |
| `mud`      | young loose river and wind deposits | sand                     |

Each feature has `kind` and `unit`. `unit` is the source's own label (age + general rock type, e.g.
"Mesozoic-Cenozoic volcanic rocks" for the Deccan Traps), so a parent can look it up. Neighbouring
polygons with the same kind *and* unit are merged, so a few same-coloured features touch each other.

- One TopoJSON object, `geology`: 45 (multi)polygon features from 265 source polygons.
- Area: 60–100°E, 5–38°N (Afghanistan to Myanmar, Sri Lanka to the Kunlun), clipped to the player's own land
  (`data/base.js`) so the colours stop at the same coast the map draws.
- File size: 177 KB.

## Source and licence

Chorlton, L.B. (compiler), 2007. *Generalized Geology of the World: Bedrock Domains and Major Faults in
GIS Format: a small-scale world geology map with an extended geological attribute database.* Geological
Survey of Canada, Open File 5529. https://doi.org/10.4095/223767

- Licence: **Open Government Licence – Canada** (https://open.canada.ca/en/open-government-licence-canada),
  as stated on the publication's record in Natural Resources Canada's Open Science and Technology Repository.
  It allows copying, changing and sharing, including commercially, with attribution.
  Macrostrat also redistributes this map under CC-BY 4.0 (its source 154).
- Attribution line: "Contains information licensed under the Open Government Licence – Canada. Geology from
  Chorlton, L.B., 2007, Generalized Geology of the World, Geological Survey of Canada Open File 5529."
- The 2007 zip still holds the old end-user agreement (`licence_e.txt`, single computer, no redistribution).
  NRCan's current record for the item names the Open Government Licence; that is the licence followed here.
- Heights for the "mud" split come from `data/relief.js` (AWS Terrain Tiles: SRTM, GMTED2010, ETOPO1;
  public domain), which `npm run build-relief` makes.

### Why not the USGS South Asia map (Open-File Report 97-470C, geo8ag)?

It is more detailed (about 1:5 000 000, with a separate Quaternary class) and USGS lists it as public domain.
But its geology was traced from the CGMW/UNESCO *Geological Map of South and East Asia*, and the permission
letters on the original CD (`PERMSSN/`) grant USGS only one-time, **non-commercial** use, require the credit
"© UNESCO / CCGM" and reserve fees for commercial use. That is not a clear open licence for a GPL repository,
so it is not used. Its official download (ScienceBase, doi:10.5066/P9YC1C8G) also blocks scripted downloads.

## How it is built

```
# 1. download of_5529.zip (577 MB) from https://doi.org/10.4095/223767
unzip of_5529.zip 'data/ArcMap9_ArcReader9/AllThemesMerged/gen.*' data/DBase_Files/rudbf/intrusdt.dbf
node tools/build-geology.mjs <path>/data/ArcMap9_ArcReader9/AllThemesMerged/gen.shp
```

1. Read `gen.shp` (the "era-level age and general bedrock category" theme) and clip it to the area.
2. Join the intrusion class (`INTCLASS`) from `intrusdt.dbf` to find the charnockites.
3. Give each polygon a kind (table below).
4. Split the young (Cenozoic) sediments: below 350 m (relief overview, 0.04° cells, 5 × 5 majority
   filter) they are `mud`, higher up `water`.
5. Clip to the land of `data/base.js`, merge neighbours with the same kind and unit, simplify (3 km),
   and write TopoJSON (quantization 50 000).

## Unit → kind

The source gives a general rock type (`RXTYP`) and an age + type label (`AGERXTP`, kept as `unit`).

| source rock type (`RXTYP`)        | condition                                     | kind       |
|-----------------------------------|-----------------------------------------------|------------|
| volcanic rocks                    |                                               | `fire`     |
| intrusive rocks                   | not charnockite                               | `fire`     |
| volcanic and intrusive rocks      |                                               | `fire`     |
| intrusive rocks                   | charnockite suite (`INTCLASS`)                | `squeezed` |
| crystalline metamorphic rocks     |                                               | `squeezed` |
| tectonic rocks                    | (crushed rock of the Indus–Tsangpo suture)    | `squeezed` |
| sedimentary and volcanic rocks    | Archean, Paleoproterozoic or Precambrian      | `squeezed` |
| sedimentary and volcanic rocks    | Mesoproterozoic or younger                    | `water`    |
| sedimentary rocks                 | Cenozoic, land below 350 m                    | `mud`      |
| sedimentary rocks                 | Cenozoic, land 350 m or higher                | `water`    |
| sedimentary rocks                 | older than Cenozoic                           | `water`    |
| unclassified rocks                | ("undivided Mesozoic/Cenozoic rocks")         | `water`    |

Examples: the Deccan Traps ("Mesozoic-Cenozoic volcanic rocks") and the Rajmahal lavas are `fire`; the
Bundelkhand, Mount Abu (Erinpura) and Singhbhum granites are `fire`; the Vindhyan and Cuddapah basins
("Neoproterozoic/Mesoproterozoic sedimentary rocks") are `water`; the Aravalli–Delhi, Dharwar and
Singhbhum belts ("Paleoproterozoic sedimentary and volcanic rocks") and the gneisses of the south are
`squeezed`; the Indo-Gangetic and Brahmaputra plains, the Bengal delta, the Indus plain and lower Thar are
`mud`; the Siwalik hills and the ranges of Balochistan are `water`.

## Limits a teacher should know

- **It is a very generalised world map** (compiled for global to continental viewing; sources mostly
  1:5 000 000, simplified further). Edges can be tens of kilometres off. Fine for "the Deccan is lava, the
  south is old squeezed rock, the north is river mud"; not for any one place or district.
- **"Mud" is worked out, not mapped.** The source is a bedrock map with no class for loose deposits. The
  young sediments on low land are shown as mud; those above 350 m as sedimentary rock. So high basins with
  loose fill (in Tibet or Balochistan) show as `water`, and low young sandstones (e.g. near the
  Tamil Nadu coast) show as `mud`. The plain's edge follows a height line, so it is a little blocky.
- **Bedrock under the sand.** Around Jaisalmer the map shows the Jurassic sandstone and limestone that the
  dunes lie on (`water`), not the dunes themselves.
- **Charnockite** (Nilgiris, Palani hills, Eastern Ghats) is called "intrusive" by the source; it is shown as
  `squeezed`, as Indian textbooks group it with the gneisses.
- **Old mixed belts** ("sedimentary and volcanic rocks") are split by age: Paleoproterozoic and older count
  as `squeezed` (they are schists now); Mesoproterozoic ones as `water`. A few small ones (e.g. near Nagpur)
  may be on the wrong side of that line.
- Some Precambrian basins are layered rock and shown as `water` (Vindhyan, Cuddapah, Chhattisgarh); the
  source codes them separately, so they are not lumped with the crystalline rocks.
- Tibet appears as a few very large units: the source has little detail there.
- Lakes and small islands follow the base map's land; parts smaller than the simplification may be blank.
