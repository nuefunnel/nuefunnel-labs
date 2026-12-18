# U-Bahn TV feed directory

Checked 18 December 2026. [Enable feeds](#enable-feeds) or [copy a mix](#try-a-mix). Start with [Munich](#munich-berlin-and-stuttgart) for authentic examples, [Hannover](#hannover) for current passenger news, or [Vienna](#austria) for excerpts of a running station screen. The [international directory](#more-networks-and-adapter-leads) also covers networks where a public rotation was unavailable or unconfirmed.

## Enable feeds

1. [Install U-Bahn TV](README.md#install) in Claude Code. If you have an older version, run `claude plugin update ubahn-tv@nuefunnel-labs` in your terminal. The city adapters require **2.3.0 or later**.
2. Run `/plugin configure ubahn-tv@nuefunnel-labs` in Claude Code and open **Feeds**.
3. Paste one or more complete URLs from the tables below, separated by spaces or commas. Keep the city suffix, such as `#mf` for Munich. Save the setting.
4. Start a new Claude Code session or run `/reload-plugins`. Run `/ubahn` to open the pane and `/ubahn status` to see which feeds loaded.

A blank **Feeds** field uses Podsumo and the Nuremberg U-Bahn. To keep those when adding a source, include both [default URLs](README.md#settings) in your list. Clear the field and save to restore the defaults.

## Try a mix

In the [mod settings](README.md#settings), append URLs to `feeds` to keep what you have, or replace the whole value with this mix of Nuremberg's rotation, Munich programme demos and Hannover transport cards.

```text
https://regiofokus.de/content/NBG_MET/playlist.json https://mcrud.de/programmformate/#mf https://api.fahrgastfernsehen.online/wp-json/uestra/v12/entry/line/de
```

For a station screen, subway artwork and a city transport bulletin, try this.

```text
https://livestream.infoscreen.at/live/Wien_SIS_yellow/playlist.m3u8 https://poetrysociety.org/poetry-in-motion/category/new-york https://www.lamata-ng.com/feed/
```

Use `/ubahn status` to check each source and `/ubahn next` to skip. The mod takes one item per feed in turn until each list runs out, then refreshes on wrap. A short list contributes fewer items. Use a short mix for more frequent Austrian excerpts.

U-Bahn TV converts the supported sources into the same internal items as Media RSS. Only the [RSS alternatives](#ordinary-media-rss) work directly in a generic MRSS reader. No service or API key is required to convert them. The mod contacts each selected publisher and downloads media to its local cache. None of these options changes the defaults.

**Access and rights.** The checks used public pages and unauthenticated GETs. A working URL establishes technical access only. Follow the publisher's terms for playback, local copies and attribution. Get clearance before republishing media, hosting a shared feed or running a public display. The directory includes links only. Counts are snapshots of items the mod parsed, with sample downloads and decodes. Individual items can expire, move or fail.

## Munich, Berlin and Stuttgart

If you saw **two screens inside an MVG U-Bahn, tram or bus**, the right one was likely [Münchner Fenster](https://www.mvg.de/ueber-die-mvg/unsere-fahrzeuge/fahrgastfernsehen.html). It runs a roughly 15-minute loop refreshed several times a day. MVG gets just over two minutes for service stories, works and travel tips. Advertising occupies at most 20%. The left screen provides trip information.

The [S-Bahn ceiling screens](https://www.s-bahn-muenchen.de/de/entdeckerzone/bewegendefakten/infotainment-deckenbildschirme) carry a separate mix including quizzes and news from BR, Süddeutsche Zeitung and Tagesschau. Large platform projections may be [Ströer Public Video Infoscreen](https://www.stroeer.de/media/02_downloads/planen_und_buchen/aussenwerbung/media_guides_city/englisch/media_guide_city_munich_english_2026.pdf#page=16). No current public playlist surfaced for these Munich systems.

**The following play archival demos** from mc R&D's [programme gallery](https://mcrud.de/programmformate/) and [ad gallery](https://mcrud.de/spotbeispiele/). The fragment is a local mod filter. Omit it for all three cities. Each gallery is a separate feed, so ads are optional. [The publisher](https://mcrud.de/impressum/) limits copies and downloads to personal, private, noncommercial use.

| City | Programme URL | Ad URL | Examples |
| --- | --- | --- | --- |
| Munich | `https://mcrud.de/programmformate/#mf` (10) | `https://mcrud.de/spotbeispiele/#mf` (3) | Gscheidhaferl trivia, cinema, Hofstatt shopping, Oper für alle, a 2019 climbing event |
| Berlin | `https://mcrud.de/programmformate/#bf` (12) | `https://mcrud.de/spotbeispiele/#bf` (3) | Besserwisser quiz, exhibitions, theatre, Kurt Weill revue |
| Stuttgart | `https://mcrud.de/programmformate/#sf` (10) | `https://mcrud.de/spotbeispiele/#sf` (3) | Photo of the day, weather, music, Sport im Park |

## Hannover

[ÜSTRA](https://www.uestra.de/aktuelles/neuigkeiten/fahrgastfernsehen/) has paired displays in vehicles and large screens in stations. Its [web edition](https://www.fahrgastfernsehen.city/) publishes ready-made headline cards. The mod takes one large image per story, drops duplicates and observes publication dates in Berlin time. This gives you current editorial material without replicating the vehicle's stop data, ads or exact sequence.

| Edition | Feed URL | Sample |
| --- | --- | --- |
| Transport | `https://api.fahrgastfernsehen.online/wp-json/uestra/v12/entry/line/de` | 15 cards on platforms, works and riding etiquette |
| News | `https://api.fahrgastfernsehen.online/wp-json/uestra/v12/entry/start/de` | 45 cards on local affairs, national news, music and sport |
| Events | `https://api.fahrgastfernsehen.online/wp-json/uestra/v12/entry/events/de` | 49 distinct cards including concerts |

## Austria

[INFOSCREEN's public player](https://www.infoscreen.at/livestream) lists 13 channels. [Programming](https://www.gewista.at/de/infoscreen) mixes news, tips, culture, trivia and advertising. A sampled Vienna segment featured Christmas tree trivia. [The media planner](https://mediaplaner.infoscreen.at/) describes the advertising slots.

These are **excerpts from live streams**. All 13 master and variant playlists responded. Two Vienna segments decoded at 1920 × 1080. The mod reads a changing HLS playlist and takes the latest two complete video segments, usually about ten seconds each. Cuts can land mid-story, and excerpts can repeat or go stale during a pause. Segment links expire quickly, so put a stream first in a short mix. For continuous viewing use the operator's player. The station colours below follow its labels, even where the URL uses a different colour.

| City and screen | Feed URL |
| --- | --- |
| Vienna, station orange | `https://livestream.infoscreen.at/live/Wien_SIS_yellow/playlist.m3u8` |
| Vienna, station blue | `https://livestream.infoscreen.at/live/Wien_SIS_pink/playlist.m3u8` |
| Vienna, Flexity tram | `https://livestream.infoscreen.at/live/Wien_ULF/playlist.m3u8` |
| Vienna, bus | `https://livestream.infoscreen.at/live/Wien_Bus/playlist.m3u8` |
| Vienna region, Wiener Lokalbahnen | `https://livestream.infoscreen.at/live/WLB/playlist.m3u8` |
| Graz, station | `https://livestream.infoscreen.at/live/Graz_SIS/playlist.m3u8` |
| Linz, station | `https://livestream.infoscreen.at/live/Linz_SIS/playlist.m3u8` |
| Linz, bus | `https://livestream.infoscreen.at/live/Linz_Mobil/playlist.m3u8` |
| Salzburg, station | `https://livestream.infoscreen.at/live/Salzburg_SIS/playlist.m3u8` |
| Salzburg, bus | `https://livestream.infoscreen.at/live/Salzburg_Bus/playlist.m3u8` |
| Innsbruck, bus | `https://livestream.infoscreen.at/live/Innsbruck_Bus/playlist.m3u8` |
| Klagenfurt, bus | `https://livestream.infoscreen.at/live/Klafu_Bus/playlist.m3u8` |
| Bregenz, station | `https://livestream.infoscreen.at/live/Bregenz_SIS/playlist.m3u8` |

## Redlof Medien and Warsaw

[Redlof Medien](https://redlof-medien.de/fahrgasttv/) publishes the seven [RegioFokus web player](https://regiofokus.de/) lists below. Six are transit services. Each returned JSON and the first media file responded to a range request. Examples come from the item titles.

| City and screen | Feed URL | Sample |
| --- | --- | --- |
| Nuremberg, U-Bahn | `https://regiofokus.de/content/NBG_MET/playlist.json` | 46 items including a sister-city quiz, timetable change, Christmas market and musical |
| Augsburg, bus | `https://regiofokus.de/content/AUG_BUS/playlist.json` | 39, museums, jobs, hockey and theatre |
| Bayreuth, bus | `https://regiofokus.de/content/BYU_BUS/playlist.json` | 32, passenger courtesy, student fares and scam awareness |
| Ansbach, bus | `https://regiofokus.de/content/ANS_BUS/playlist.json` | 30, city bus anniversary, swimming, education and vouchers |
| Ansbach, Brücken-Center mall | `https://regiofokus.de/content/ANS_BRC/playlist.json` | 35, shops, parking, recruitment and winter events |
| Ulm / Neu-Ulm, bus | `https://regiofokus.de/content/ULM_BUS/playlist.json` | 40, roadworks, energy and local headlines |
| Ulm, tram | `https://regiofokus.de/content/ULM_TRA/playlist.json` | 46, construction, university admissions and hiring |

[Warsaw MZA](https://www.mza.waw.pl/oferta/reklama/reklama-wewnetrzna/) publishes **three ad demos** for bus LCDs. Use `https://www.mza.waw.pl/oferta/reklama/reklama-wewnetrzna/` for Stodoła, Teatr Roma and speedway spots. The theatre spot decoded as 15 seconds of 1280 × 540 video. The current bus schedule remains unknown.

## US transit artwork

[Poetry in Motion](https://poetrysociety.org/programs/poetry-in-motion) pairs poems with artwork. [New York's MTA](https://www.mta.info/document/175566) confirms digital display. These are **city archives**, including print work, with no claim that every poster ran digitally. The mod shows the poster for 20 seconds and links to its poem and credits. Text-only entries are skipped. Check the rights notices for each work.

| City | Feed URL | Posters |
| --- | --- | ---: |
| New York | `https://poetrysociety.org/poetry-in-motion/category/new-york` | 88 |
| Los Angeles | `https://poetrysociety.org/poetry-in-motion/category/los-angeles` | 32 |
| San Francisco | `https://poetrysociety.org/poetry-in-motion/category/san-francisco` | 15 |
| Providence | `https://poetrysociety.org/poetry-in-motion/category/providence` | 13 |
| Nashville | `https://poetrysociety.org/poetry-in-motion/category/nashville` | 8 |

## Transport alternatives in Africa and Asia

These are agency sources for a local mix. They don't reproduce vehicle screens.

| City | Feed URL | What plays |
| --- | --- | --- |
| Lagos | `https://www.lamata-ng.com/feed/` | [LAMATA news](https://www.lamata-ng.com/category/lamata-news/). Four of ten articles contained usable photos, including an electric bus launch. The adapter reads one embedded image per illustrated article. |
| Singapore | `https://api.data.gov.sg/v1/transport/traffic-images` | Eight [LTA Traffic Images](https://data.gov.sg/collections/354/datasets/d_6cdb6b405b25aaaacbaf7689bcc6fae0/view) in the sample. Road cameras with capture times, filtered out after 15 minutes. Contains information from the Land Transport Authority via data.gov.sg under the [Singapore Open Data Licence](https://data.gov.sg/open-data-licence). |

## Ordinary Media RSS

These work with the existing RSS reader. Each returned images and a working first JPEG. Expect a picture with a caption, without the graphics or ad scheduling of a transit channel. Check individual photo licences and publisher terms.

| Area | Feed URL | Sample |
| --- | --- | --- |
| New York | `https://www.flickr.com/services/feeds/photos_public.gne?id=61135621@N03&format=rss2` | [MTA](https://www.flickr.com/photos/mtaphotos/), 20 photos of works and station openings |
| Los Angeles | `https://www.flickr.com/services/feeds/photos_public.gne?id=30993133@N04&format=rss2` | [Metro Library](https://www.flickr.com/people/metrolibraryarchive/), 20 archival photos |
| Seattle | `https://www.flickr.com/services/feeds/photos_public.gne?id=35660569@N08&format=rss2` | [SDOT](https://www.flickr.com/photos/sdot_photos/), 20 street and transit photos |
| Chicago | `https://www.flickr.com/services/feeds/photos_public.gne?id=48411817@N04&format=rss2` | CTA archive, 20 photos, last upload in sample from 2019 |
| Barcelona | `https://www.flickr.com/services/feeds/photos_public.gne?id=47992860@N02&format=rss2` | [TMB](https://www.flickr.com/photos/tmbarcelona/), 20 archival photos from 2015 |
| Hong Kong | `https://www.scmp.com/rss/2/feed` | [South China Morning Post](https://www.scmp.com/feed-rss), 50 local news images |
| South Africa | `https://www.sowetan.co.za/arc/outboundfeeds/rss/category/news/` | [Sowetan](https://www.sowetan.co.za/information/rss-feeds/), 65 national news images |

## More networks and adapter leads

These links are for investigation. No full public screen rotation surfaced for these systems in this survey. A contract notice, product page or launch announcement describes what a network carries, and does not establish the current operator or today's schedule. The most promising further work is Boston's existing diversion artwork, followed by licensed short programmes from Tokyo.

### United States

| City | What runs | Access and next step |
| --- | --- | --- |
| Boston | MBTA [passenger screens](https://github.com/mbta/screens) and service notices | The public [V3 alerts](https://api-v3.mbta.com/alerts) returned 98 alerts. Four had diagram images, one active at the check. A JSON adapter could map header, image, link and each active period. Allow an empty feed. |
| New York | [OUTFRONT MOMENTS](https://investor.outfront.com/news/news-details/2020/OUTFRONT-Media-Brings-Curated-Content-To-Commuters-With-MOMENTS-by-OUTFRONT/default.aspx) has featured recipes and local outings between ads. | Ask the network for a licensed editorial feed. The MTA photo and poetry sources above are separate. |
| Chicago | [CTA digital advertising](https://www.transitchicago.com/cta-to-nearly-triple-digital-advertising-network-under-new-agreement/) and [DIY arrival boards](https://www.transitchicago.com/developers/diydisplay/) with weather and alerts | The DIY board is HTML. [Rail alerts](https://www.transitchicago.com/rss/railalertsrss.aspx) yielded 12 text items and zero playable media. Render cards first. |
| Los Angeles | [Metro Digital Shorts](https://art.metro.net/artworks/exhibitions/highlight/digitalshorts/) includes six artworks shown between ads and information at stations such as 7th St/Metro Center. | Online programme guide. Seek the actual short films and playback permission from Metro Art. |
| Washington, DC | [WMATA digital art](https://www.wmata.com/initiatives/art-in-transit/digital-artwork.html) at Metro Center, Crystal City and other stations | Preview images and YouTube links. No direct video feed found. |
| San Francisco Bay Area | BART [Transit Saves](https://www.bart.gov/news/fun/transitsaves) campaign and [fan birthday ads](https://www.bart.gov/news/fun/FanAds) | Campaign examples. Automated gallery retrieval was unreliable. |
| Seattle | [Westlake Monorail ribbon ads](https://www.pacificoutdooradvertising.com/seattle-monorail-advertising/) and [RapidRide information screens](https://connectpoint.com/customer/king-county-metro-seattle-wa/) | Ad slots and real-time arrivals are distinct products. Recreate information cards from public transit data. |

### Europe

| City | What runs | Access and next step |
| --- | --- | --- |
| Barcelona | [MouTV](https://noticies.tmb.cat/moutv) on the metro and buses combines service information with short news pieces and ads. | The page has a demonstration video. The separate [TMB RSS](https://noticies.tmb.cat/rss) returned ten stories but no usable enclosures. |
| Milan, Rome, Brescia, Genoa | [Telesia Metro](https://telesia.it/telesia-metro) on platforms, [Milan buses](https://telesia.it/telesia-bus) and [Rome trains](https://telesia.it/train_foto). [Class Editori](https://www.classeditori.it/prodotti/go-tv) describes travel, news, weather, ads, sport and music. | Product pages and campaign examples. Ask Telesia for editorial clips. |
| London | [Art on the Underground](https://art.tfl.gov.uk/projects/de-re-touch/) commissioned digital screen works including Benedict Drew's video. | The [site RSS](https://art.tfl.gov.uk/feed/) returned ten articles without playable media. Approach the project for the works. |
| Hamburg | [HOCHBAHN](https://dialog.hochbahn.de/gute-fahrt/neues-fahrgastfernsehen-eins-fuer-u-und-s-bahn/) describes shared U-Bahn and S-Bahn passenger TV. | Historical description. Verify current syndication with the operator. |
| Bern, Lucerne, Lausanne, Lugano | [APG TrafficMediaScreen](https://www.apgsga.ch/de/produkte-und-preise/werbeformate/trafficmediascreen) sells [short ad slots](https://www.apgsga.ch/de/produkte-und-preise/preise-und-rabatte/specials-und-packages/profitline-tms). | Advertising inventory. Request approved examples or an editorial feed. |

### Asia

| City | What runs | Access and next step |
| --- | --- | --- |
| Tokyo | [JR East area TRAIN TV](https://www.jeki.co.jp/info/detail/?id=1619) features travel, crafts, food and [branded formats](https://www.jeki.co.jp/transit_ad/entry/?cat=tr_signage&id=124). | The [channel](https://www.youtube.com/channel/UCzVfRo1AQpGHN6o-yRX4s_w) publishes selected shows. Its [Atom feed](https://www.youtube.com/feeds/videos.xml?channel_id=UCzVfRo1AQpGHN6o-yRX4s_w) had 15 entries with player links. Request direct video files. [Tokyo Metro etiquette posters](https://www.tokyometro.jp/news/2026/224016.html) are a separate rights enquiry. |
| Hong Kong | [MTR in-train TV](https://www.mtr.com.hk/en/corporate/tenders/Q108967.html) on East Rail and Tuen Ma mixes operations, news, finance, weather and ads. | [Ad sales](https://www.mtr.com.hk/en/corporate/tenders/1075.html) covers additional lines. The separate [Transport Department alerts](https://www.td.gov.hk/en/special_news/spnews_rss.xml) had 13 text items. A renderer could turn those into cards. |
| Singapore | [SPH Media and SMRT](https://www.sph.com.sg/media-centre/media-releases/sph-media-and-smrt-sign-mou-to-enrich-commuter-experience-with-all-round-access-to-trusted-news-and-content/) announced commuter news programming. | No public screen loop identified. [CNA RSS](https://www.channelnewsasia.com/rss) offered thumbnails only in the Singapore sample. Use LTA above for traffic instead. |
| Mumbai and Kolkata | [ONTV Mumbai](https://ontv.co.in/ontv_mumbai.php) and [Kolkata](https://ontv.co.in/ontv_kolkata.php) sell advertising on suburban trains. | Network and campaign information. Request authorised spot examples. |

### Africa

| City | What runs | Access and next step |
| --- | --- | --- |
| Johannesburg and Cape Town | [Transit.TV](https://www.transitads.co.za/product/transit-tv/) serves taxi ranks and stations, including [Park Station and Cape Town Station](https://www.transitads.co.za/footprint/). Regional news, lifestyle, sport and ads such as [YouTube Go](https://www.transitads.co.za/news-article/youtube-go-features-transit-tv/). | Ask Transit Ads for editorial syndication. [Gautrain TV](https://www.jcdecauxafrica.com/dooh) is a separate advertising network. |
| Lagos | [ValueMedia](https://www.valuemedia.com.ng/) advertises on BRT buses and trains. [BRT TV's launch](https://guardian.ng/features/value-media-partners-lamata-primero-tv-to-launch-brt-tv/) described educational material and entertainment. | The illustrated LAMATA feed above covers agency news. A copy of the bus loop would need the operator. |
| Nairobi | [RockFort](https://rockfortmedia.odoo.com/) proposes advertising screens in matatus along commuter routes. | Rollout proposal. Actual coverage and public access remain unverified. |
| Cairo | [Cairo Metro](https://www.cairometro.gov.eg/en/activities1) licenses station advertising. [Alliance Media](https://www.alliancemedia.com/egypt/) lists digital and static formats. | Inventory only. No public programme or player located. |

## Adapter notes

- RegioFokus and ÜSTRA return JSON with finished media. Use the vendor's validity window and a stable item identity. The ÜSTRA endpoint is versioned and could change with the web app.
- The Fenster, MZA and Poetry Society pages are HTML galleries. Their adapters read only the recognised elements and publisher-hosted media. Page redesigns may require parser changes.
- The Austrian adapter supports only the listed unencrypted HLS layout. Its temporary segment URLs are unsuitable for a persistent MRSS document. A separate authorised relay would need to provide stable, time-limited media files.
- LAMATA embeds photos in RSS article bodies. LTA provides timestamped camera images in JSON. Both are handled only at their named URLs.
- For an external MRSS exporter, use each finite item's title, link, ID, media URL, kind, duration and validity. A YouTube watch URL, dashboard page or text alert is insufficient as a media URL. A public export would also need appropriate distribution rights.
