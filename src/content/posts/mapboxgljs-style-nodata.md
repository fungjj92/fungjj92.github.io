---
title: Styling nodata values in a MapboxGLJS chloropleth
date: 2020-10-28T10:10:10
author: Jenny Fung
tags:
  - Technology
  - Software
  - Geospatial
---

### Styling `nodata` values in a MapboxGLJS chloropleth

> ![A screenshot of the problematic geometry: a no data polygon](/media/chloropleth.png)
> This month I styled vector tiles with some no data values as a chloropleth using MapboxGLJS and Mapbox style expressions. The starting point was a step expression-based style generated in Mapbox Studio. When approaching styling vector tile maps, I’ve thus far relied on Mapbox Studio for style code because the leanness of Mapbox expression syntax is hard to reason about and write from scratch. The Studio code is usually sufficient, but we ran into a problem here visualizing no data geometries. 

<!--more-->

```javascript
const BLUE1 = '#E5FFFF';
const BLUE2 = '#ACE0FF';
const BLUE3 = '#74A9CF';
const BLUE4 = '#045a8d';
const BLUE5 = '#002C5A';

const COLOR_RAMP = [
    BLUE1,
    0.2,
    BLUE2,
    0.4,
    BLUE3,
    0.6,
    BLUE4,
    0.8,
    BLUE5,
];

const style = {
    paint: {
        'fill-color': ['step', ['get', 'vectortile_field_name'], ...COLOR_RAMP],
        'fill-outline-color': 'rgba(0,0,0,0.4)',
        'fill-opacity': 0.7,
    },
};
```

The default `paint.fill-color` style property value is #000000 (black). No data geometries, having no specified styling, fallback to that color. We wanted to avoid drawing attention to the holes in the dataset, so we wanted a subtler fill than that.

Unfortunately, step expressions do not allow you to target and style `nodata` geometries or otherwise override the default value. I looked for another expression type that could, and tried to rewrite the step style. I landed on case expressions:

```javascript
const NO_DATA_COLOR = 'rgba(48, 48, 48, .3)';
const BLUE1 = '#E5FFFF';
const BLUE2 = '#ACE0FF';
const BLUE3 = '#74A9CF';
const BLUE4 = '#045a8d';
const BLUE5 = '#002C5A';

const COLOR_RAMP = variable => [
    ['==', variable, null],
    NO_DATA_COLOR,
    ['>=', variable, 0.8],
    BLUE5,
    ['>=', variable, 0.6],
    BLUE4,
    ['>=', variable, 0.4],
    BLUE3,
    ['>=', variable, 0.2],
    BLUE2,
    ['>=', variable, 0],
    BLUE1,
    NO_DATA_COLOR,
];

const style = {
    paint: {
        'fill-color': ['case', ...COLOR_RAMP(['get', 'vectortile_field_name'])],
        'fill-outline-color': 'rgba(0,0,0,0.4)',
        'fill-opacity': 0.7,
    },
};
```

With case expressions, we can pinpoint setting an rgba  for any value or value range including `null`, as well as override the default property value. You’ll notice case expressions read like conditional statements (e.g. if/else), so they feel familiar and more approachable. I prefer their readability, maintainability, and flexibility over step expressions and I can see myself pulling them out of the toolkit earlier the next time I style a vector tile map.

----

Written for the company blog of former employer Azavea, now Element84 by acquisition.

Curious for more? See [the blogs I wrote][my blogs] for Azavea or peruse other geospatial, company, and web software content.

[my blogs]: https://element84.com/author/jfung/
