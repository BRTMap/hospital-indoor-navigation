# Hospital wayfinding and department search · BRTMap

Patients can look up a department, check the clinic floor and plan a route from a place they know.

**[Try hospital wayfinding](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html)** · **[Discuss hospital integration on WeChat](#contact)** · [Integration](#setup) · [简体中文](README.md)

> **Try it**　Search the directory for 儿科中心 (pediatrics), select the clinic on F1 and choose a starting point.

| Department directory | Scan for mobile |
| :---: | :---: |
| <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/hospital-indoor-navigation/docs/demos/hospital-directory.jpg" alt="Hospital wayfinding" width="142"></a> | <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/qr/hospital-indoor-navigation-brtmap.png" alt="Hospital wayfinding demo QR" width="144"></a> |

**Selected BrightBeacon partners** · [More partners](https://brtbeacon.cn/next/about#partners)

<table>
  <tr>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-45.png" width="110" alt="The First Hospital of Lanzhou University"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-46.png" width="110" alt="Hunan Cancer Hospital"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-44.png" width="110" alt="Mianyang Central Hospital"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/jinan-hospital.png" width="110" alt="Jinan Central Hospital"></td>
  </tr>
</table>

[BrightBeacon](https://brtbeacon.cn/next/about) · [Hospital solutions](https://brtbeacon.cn/next/solution/sanitariumCases) · [All 9 demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos)

## Connecting appointments to the directory

The home screen also links to pharmacies, triage desks and lifts.

For appointment integration, match department IDs to a map `POI_ID` or `REGION_ID`. Include the clinic area and floor to distinguish duplicate names. Live positioning requires an on-site service.

<a name="setup"></a>

## Use your own venue

Verify your building ID and map token in the [BRT Open Platform](https://open.brtmap.com) under 建筑与地图 → 建筑管理.

[Map API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [Positioning](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK playground](https://help.brtmap.com/online-example-threejs/index.html) · [BrightBeacon](https://brtbeacon.cn/)

If you need a project configuration, try the live demo or [request evaluation access](#contact).

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` in the app directory to generate `dist/` and `npm run preview` to preview the build.

## Source guide

| Source | What to look for |
| --- | --- |
| [src/views/home/useHospitalDepartments.js](src/views/home/useHospitalDepartments.js) | Inspect the `home2` filters, pagination, retries and floor reset. |
| [src/views/home/Index.vue](src/views/home/Index.vue) | Trace department labels and the handoff of `POI_ID` or `REGION_ID` to the map. |
| [src/views/map/Index.vue](src/views/map/Index.vue) | Inspect how the map handles a destination from the directory. |
| [src/components/map-route-planning/Index.vue](src/components/map-route-planning/Index.vue) | Continue to endpoint selection and the route panel. |

## Before integration

**How do I link an appointment to the right clinic?**

Map internal department codes to POIs. If several clinics share a department, use the campus, floor and room number to disambiguate. Use fictitious appointments for testing.

**Can I try directions off site?**

Yes. Set a mapped place as the start, choose a destination on another floor and run simulated navigation. Routes between floors need connected stairs or lifts in the routing network.

**Can I integrate an existing app?**

Start with the mobile web demo and match your department, booth, store or space IDs to map POIs. See the [positioning guide](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) for WeChat Mini Programs, Alipay Mini Programs and native apps.

[See all industry demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos)

## Contact

For indoor mapping, multi-floor routing or on-site positioning, email [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com) or scan the QR code below to add us on WeChat. In your friend request, include **BRTMap + project type**, for example, “BRTMap exhibition guide”.

<img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/hospital-indoor-navigation/docs/readme/wechat.png" alt="Scan to add us on WeChat" width="240" />

## Usage and licensing

The original sample application code in this repository is licensed under the [Apache License 2.0](LICENSE). You may use, modify and distribute it, including in commercial projects, subject to the license. When redistributing the code, include a copy of the license, mark modified files and retain applicable notices as required by Section 4. See [NOTICE](NOTICE) for attribution.

This license covers only the original sample code. Check the terms for other resources separately.

- The BRTMap mapping, positioning and navigation SDKs, building maps, point of interest (POI) data and online services have separate terms. Use your own authorized API keys and access tokens for deployment.
- BRTMap and other brand names, trademarks and logos belong to their respective owners. Follow the applicable trademark rules when using them.
- Assets such as images, videos and fonts, as well as third-party dependencies, are subject to their own licenses.
