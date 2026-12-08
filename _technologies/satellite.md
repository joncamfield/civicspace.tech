---
title: "Satellite Systems"
description: "A satellite is an object that orbits a planet or star; it can be a natural body like the Moon orbiting Earth, or an artificial object deployed by humans for diverse functions, including communication, Earth observation, navigation, and scientific exploration."
excerpt: ""
header:
  overlay_color: "#efec8e"
  overlay_filter: "0"
  overlay_image: /assets/images/tech/satellite-v1-1200x1200.png
teaser: /assets/images/tech/satellite-v1-1200x1200.png
tags:
  - "Design with the User"
  - "Understand the Existing Ecosystem"
  - "Design for Scale"
  - "Be Data Driven"
  - "Use Open Standards, Open Data, Open Source, and Open Innovation"
  - "Address Privacy & Security"
  - "SDG 3: Good Health and Well-Being"
  - "SDG 8: Decent Work and Economic Growth"
  - "SDG 9: Industry, Innovation and Infrastructure"
  - "SDG 10: Reduced Inequalities"
  - "SDG 11: Sustainable Cities and Communities"
  - "SDG 16: Peace, Justice and Strong Institutions"
  - "SDG 17: Partnerships for the Goals"
see_also:
  - automation
  - robots-drones
  - big-data
  - iot-sensors
  - gender
---

{% include figure image_path="/assets/images/satellite/satellite-cube.png" alt="Irvine03 CubeSat" caption="Irvine03 CubeSat Source: https://ipsf.net/news/nasa-selects-irvine03-cubesat-for-launch-mission/" %}

<details class="section" open markdown="1">
<summary><h2 id="what-is">What is a satellite?</h2></summary>

A satellite is an object that orbits a planet or star; it can be a natural body like the Moon orbiting Earth, or an artificial object deployed by humans for diverse functions, including communication, Earth observation, navigation, and scientific exploration.

While Earth has one natural satellite, the Moon, [several thousand](https://www.ucsusa.org/resources/satellite-database) artificial satellites trace orbits around the Earth. These human-made satellites range from 10 centimeter cubes weighing about a kilogram, called [SmallSats](https://www.nasa.gov/content/what-are-smallsats-and-cubesats), to the International Space Station. Each carries instruments to perform specific tasks like connecting distant points through telecommunications links and observing Earth’s surface.

{% include figure image_path="/assets/images/satellite/satellite-nasa.jpg" alt="Flyaround view of the International Space Station" caption="NASA & STS-132 Crew: Flyaround view of the International Space Station Source: https://images.nasa.gov/details-s132e012208" %}

</details>

<details class="section" markdown="1">
<summary><h2 id="how-it-works">How do satellites work?</h2></summary>

Satellites use specialized instruments to perform applications such as communication, Earth observation, navigation, and scientific research, collecting and transmitting relevant data back to ground stations, while being remotely managed and controlled.

At the most basic level, satellite systems have three component segments: the space segment, the terrestrial segment, and the data link between the two. In satellite systems that are comprised of multiple space objects, there is also often a data link between the satellites. Since satellites in Earth’s orbit can be several thousand kilometers away from the nearest human, all of the instruments, tools, and fuel a satellite might need must be loaded into the machine at the start. This makes it difficult to change a satellite’s primary mission, although different end users may use the same satellite-derived data for varying purposes.

The terrestrial segment is most often a ground station that receives radiofrequency signals from satellites, but some systems have multiple ground stations or even transmit data to end users directly. For instance, while ground stations can be acres of antenna and data processing facilities, a television satellite dish or a satellite phone are two types of personal ground stations.

</details>

<details class="section" markdown="1">
<summary><h2 id="orbit">What is an orbit?</h2></summary>

{% include figure image_path="/assets/images/satellite/satellite-orbit.png" alt="Diagram of the orbits around the Earth" caption="Diagram of the orbits around the Earth Source: https://earthobservatory.nasa.gov/ContentFeature/OrbitsCatalog/images/orbits_schematic.png" %}

Orbits are the result of two objects in space interacting with just the right balance of gravity and momentum. If a satellite has too much momentum, it will overcome Earth’s gravity and escape out of orbit and move into deep space. If a satellite has too little momentum, it will be pulled down into Earth’s atmosphere. As long as a satellite’s momentum remains constant, the object will travel in a predictable, infinitely repeating path around the Earth.

Not all satellites have the same momentum, and therefore different satellites orbit the Earth on different paths. These orbits are broadly grouped by their altitude above the Earth’s surface. These categories are, from lowest to highest altitude, low Earth orbit (LEO), medium Earth orbit (MEO), and geostationary or geosynchronous equatorial orbit (GEO). While there is no globally recognized “edge” of space, low Earth orbit is generally considered the region below 1000 km above the Earth’s surface.

At the lowest altitudes, satellites must use [onboard propulsion systems](https://www.aerosociety.com/news/electric-thrusters-promise-space-revolution/) to overcome the effects of Earth’s atmosphere, which drags satellites out of orbit. When a satellite cannot overcome this drag, it de-orbits and often burns up upon reentry into Earth’s atmosphere. Sometimes, satellites or their component parts survive the reentry and crash into the surface of the Earth or into the ocean. Recent technological advancements have enabled satellite operators to achieve orbit at these very low altitudes. Typically, satellites in these low orbits take less than two hours to make one full trip around the globe. The amount of time a satellite takes to make one rotation around the Earth is called the “period.”

In contrast, geostationary or geosynchronous orbits take a full 24 hours to circle the globe. Because their period keeps pace with the rotation of the Earth, these satellites appear to stay fixed in one spot above the Earth unless an operator maneuvers them. GEO orbits are about 36,000 km above the surface of the Earth. The MEO region encompasses the remaining space between LEO and GEO.

Certain altitudes are better suited for certain types of tasks than others. For instance, because satellites in LEO are so close to the Earth’s surface, no one satellite can provide wide coverage of the Earth’s surface. Satellites in MEO and GEO can “see” more of the Earth at any one point in time, by virtue of their distance away from the Earth. The area of the Earth that a satellite can observe or service is called the “[field of regard](https://www.cbo.gov/publication/59175).” The size of this field is an important factor in deciding how many satellites an operator needs to provide a service and how high those satellites should be in orbit.

{% include figure image_path="/assets/images/satellite/satellite-mount-merapi.png" alt="Satellite imagery of Mount Merapi, Indonesia" caption="Satellite imagery of Mount Merapi, Indonesia Source: https://www.planet.com/gallery/#!/post/mount-merapi-fumes" %}

<details class="subsection" open markdown="1">
<summary>Megaconstellations and Modern Advancements</summary>

Early satellites were relatively small machines that performed rudimentary tasks or demonstrated a capability. During the early days of space exploration, designing and building a satellite was an expensive and long-term undertaking. Launching the satellite into space was another expensive step along the way to deploying a satellite. As engineers gained expertise in building and launching satellites, these machines grew in size and sophistication. Engineers designed hulking satellites weighing thousands of kilograms to carry several instruments, many of which remain in space today.

The paradigm of building one large object has shifted toward building many small objects to accomplish the same mission. These small satellites support the same mission in concert, forming networks called constellations. The concept of operating constellations of satellites is not particularly new – [ambitious business plans](https://www.iridiummuseum.com/exhibits/iridium-an-overview/) from the 1980s aimed to leverage dozens of satellites to offer global telecommunications services. Constellations of satellites are often designed to provide a baseline of regional coverage, with the potential to enlarge the service range later. For instance, Japan’s [Quasi-Zenith Satellite System](https://qzss.go.jp/en/overview/services/sv01_what.html) uses a constellation of four satellites working in concert to provide navigation services in Asia-Pacific. The principle of using many satellites in concert has become more popular over time.

The plummeting cost of satellite [manufacturing](https://www.washingtonpost.com/technology/2021/04/06/small-satellites-growth-space/) and [launch](https://aerospace.csis.org/data/space-launch-to-low-earth-orbit-how-much-does-it-cost/) has facilitated more exotic designs that include thousands of satellites, called [megaconstellations](https://www.technologyreview.com/2020/02/26/905733/satellite-mega-constellations-change-the-way-we-use-space-moon-mars/). Operating hundreds or thousands of coordinated satellites in a megaconstellation offers distinct benefits. Megaconstellations can consist of thousands of satellites in LEO. Satellites in LEO have small fields of regard, meaning they can only service a sliver of the Earth’s surface at any given time. Adding another satellite, or several satellites, increases the service area by expanding the field of regard. Megaconstellations take this principle to the extreme, knitting thousands of individual satellites’ fields of regard together to create a blanket of coverage. Coordinating and precisely positioning satellites ensures the network can send signals to any point on the Earth at any time.

Operating in LEO offers other benefits. Megaconstellations orbiting at relatively low altitudes can send and receive signals from the ground more quickly than those further away from the Earth’s surface. Because the signal does not have to travel as far, LEO megaconstellations reduce the time a signal is “in transit” between ground stations and satellite terminals, called “latency.” This facilitates faster communications with less lag. Megaconstellations with low latency can help organizations become more efficient and productive as they transition to [5G technologies](/technologies/5g/).

The further the distance between a satellite and the Earth, the more onboard power the satellite needs to send a signal from space to Earth. Minimizing the distance between satellites and ground stations also minimizes the amount of onboard power needed to produce the signal. This in turn helps reduce the satellite’s size, and often the price of manufacturing. Thus, although megaconstellations require hundreds if not thousands of satellites to provide global coverage, these satellites are generally cheaper per unit. This helps satellite owners stockpile replacement satellites in case any of the assets fail to reach orbit or break once they are in space.

The general trends of satellites becoming cheaper and decreasing launch costs have enabled more than just megaconstellations. Reducing the costs of fabricating and placing a satellite in orbit has opened the playing field to new actors, especially those who may have been excluded from participating in satellite-systems developments based on price alone. Space is no longer restricted to high income countries; now low and middle income countries (LMICs) can own the [entire](https://birds1.birds-project.com/JGMNB_NEWSLETTER_NO1.pdf) satellite-development lifecycle, including mission design, satellite fabrication, testing and validation, and operations. Relatively lower costs also allow prospective satellite operators to undertake missions that may not have been financially attractive to large or foreign corporations that did not have shared societal motivations.

</details>

<details class="subsection" open markdown="1">
<summary>Satellite Lifecycles/Environmental Issues/Debris Risks</summary>

In addition to the thousands of operational satellites in orbit, there are [millions](https://www.nasa.gov/mission_pages/station/news/orbital_debris.html) of pieces of space trash. Orbital debris is essentially anything in orbit that does not work – this includes everything from non-functional satellites to fragments of [exploding bolts](https://www.popsci.com/exploding-bolts-travel-through-space/) that are used to separate spacecraft from rocket boosters. Clouds of debris are generated when two space objects collide, independent of whether the collision was accidental or intentional. Even [very small pieces](https://www.esa.int/Enabling_Support/Operations/Space_debris_assessing_the_risk) of debris are dangerous – debris as small as a centimeter can be lethal in collisions with operational satellites. Some [regions](https://www.esa.int/Enabling_Support/Operations/Space_debris_assessing_the_risk) of space are more threatened than others, due to the density of the debris or the potential for debris-creating events.

There is an emerging movement to both [reduce](https://www.weforum.org/projects/space-sustainability-rating) the amount of debris created by space activities and to [remove](https://fas.org/publication/how-do-you-clean-up-170-million-pieces-of-space-junk/) the existing derelict objects. This emphasis on [space sustainability](https://swfound.org/media/206407/swf_space_sustainability_booklet_2018_web.pdf) bodes well for the future. Nevertheless, the current state of the orbital environment presents elevated debris risks. The increase in the amount of debris – originating from the nations most established in space – has imposed risks on new entrants.

{% include figure image_path="/assets/images/satellite/satellite-solar-panels.png" alt="Hubble Space Telescope solar panels showing debris impacts" caption="Solar panels from the Hubble Space Telescope showing debris impacts Source: https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2009/05/esa_built-solar_cells_retrieved_from_the_hubble_space_telescope_in_2002/10102613-2-eng-GB/ESA_built-solar_cells_retrieved_from_the_Hubble_Space_Telescope_in_2002_article.jpg" %}

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="relevance">How are satellites relevant in civic space and for democracy?</h2></summary>

Satellites provide services and collect data that greatly benefit society. Satellite systems provide broadband and telecommunications services that offer citizens another avenue for digital connectivity. Digital connectivity is an invaluable tool that can expand citizens’ access to civic space, support democratic processes, and empower freedom of expression. While the fundamental principles and physics underpinning these applications remain constant, novel paradigms in the satellite-system design, such as megaconstellations, have reduced the costs to access these services. Other types of satellites have experienced more linear, but nonetheless impactful, technology advancements. For example, better optical sensors allow satellites to collect more precise and clear imagery of Earth. These satellite-derived data are invaluable for both crisis response and long-term planning, enabling well-organized emergency response work as well as empowering efforts to strengthen democracy. Other sensors allow scientists to analyze the impact of climate change and design more appropriate remediation processes.

Internet connectivity has [famously](https://www.undp.org/sites/g/files/zskgke326/files/migration/eurasia/Civic-Participation-of-Youth-in-the-Digital-Word.pdf) enabled activism and fostered communities of civic-minded individuals around the world. Satellite-enabled connectivity builds on these trends, helping link citizens to social services and each other. Satellite internet networks overcome many of the logistical [challenges](https://www.pewtrusts.org/en/research-and-analysis/articles/2022/12/08/broadband-access-still-a-challenge-in-rural-affordable-housing) that prevent terrestrial broadband networks from serving rural or difficult-to-reach communities. Public-private [partnerships](https://www.intelsat.com/resource/case-study/halo-indonesia-bringing-connectivity-to-dispersed-island-communities/) have improved services in areas that suffered from poor or nonexistent broadband connectivity.

Other Earth observation tools can be used to improve democratic processes. Detailed maps derived from satellite imagery can help prepare for, execute, and analyze election results. Satellite data provides a clear view of electoral maps, allowing civil society to identify issues and propose meaningful changes. For instance, satellite maps can identify underserved populations and validate new polling stations in the runup to an election. Precise maps can also reveal voting trends and, when overlaid with socioeconomic or demographic information from other sources, can inform renewed efforts on voter outreach and campaign strategy. Satellite connectivity has a [proven history](https://www.ses.com/blog/how-satellite-connectivity-helped-increase-transparency-burkina-faso-elections) in facilitating the collection and transmission of votes in a secure, transparent, and timely manner.

Satellite services directly support development work over a range of efforts, including [agricultural development](https://www.unoosa.org/oosa/en/benefits-of-space/agriculture.html), [environmental monitoring](https://www.aaas.org/resources/satellite-imagery-analysis-environmental-monitoring-turkmenbashi-turkmenistan), and mapping [socioeconomic indicators](https://www.imf.org/en/Publications/fandd/issues/2019/09/satellite-images-at-night-and-economic-growth-yao). These types of data support both project planning and monitoring and evaluation. In the past, large satellites used massive optical or other types of sensors to collect data while passing over the Earth. The miniaturization of these sensors allows operators to launch several satellites, reducing the amount of time it takes to revisit a site of interest. Emerging satellite-system-design paradigms like large constellations of Earth-observation satellites can revisit areas of the Earth more frequently, collecting data that allow researchers to monitor changes with more nuance and fidelity.

{% include figure image_path="/assets/images/satellite/satellite-massif.png" alt="The Mulanje Massif captured by the ISERV system aboard the International Space Station" caption="The Mulanje Massif, captured by the ISERV system aboard the International Space Station Source: https://www.nasa.gov/image-article/servirs-iserv-image-of-mulanje-massif-malawi/" %}

Satellite imagery and Earth-observation data go beyond playing a role in monitoring the impact of development efforts and can be used to plan responses to crises. In a post-pandemic world, good data on epidemiology and other public health issues have never been more valuable. Satellites are [instrumental](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2730234/) in collecting that data. Satellite data is [increasingly](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4844834/) leveraged for public health applications, including understanding the underlying factors that affect who is most at risk of illness. [Recent advances](https://link.springer.com/chapter/10.1007/978-3-030-94426-1_5) in satellite data collection have helped researchers build a deeper and more nuanced understanding of public health issues. This in turn aids tailored responses, and in some cases can support preventative efforts. For instance, analysis of data collected by satellites can help identify where the [next public health hazard](https://www.drivendata.org/competitions/143/tick-tick-bloom/page/650/#satellite-imagery) might occur, enabling preventative action. This type of satellite service can be made even more powerful when used [in concert](https://www.brookings.edu/articles/how-satellites-and-ai-can-fix-development-data-problems/) with other emerging technologies like [Artificial Intelligence and Machine Learning](/technologies/machine-learning/) and [Big Data](/technologies/big-data/) projects.

{% include figure image_path="/assets/images/satellite/satellite-earth.png" alt="Composite image of the Earth at night" caption="A [composite image](https://earthobservatory.nasa.gov/images/90008/night-light-maps-open-up-new-applications) of the Earth at night produced by imagery from the [Moderate Resolution Imaging Spectroradiometer](https://modis.gsfc.nasa.gov/about/). This type of imagery has been [used by public health researchers](https://www.nih.gov/news-events/nih-research-matters/using-satellite-imagery-improve-vaccination-coverage) to better estimate at-risk populations" %}

Current satellite technology and services are vulnerable to authoritarian or antidemocratic efforts. As satellites are, at their core, hardware, physical attacks remain a serious threat. Ground stations and terminals are often targeted in attempts to keep citizens from accessing satellite-enabled connectivity. Television antennas and satellite internet terminals are difficult to hide without reducing their efficacy, making them easy targets for police or antidemocratic security services who wish to [limit](https://www.pbs.org/newshour/world/myanmar-junta-limits-internet-seizes-satellite-tv-dishes) citizens’ access. [Designs](https://techcrunch.com/2023/03/14/amazon-reveals-terminal-designs-for-project-kuiper-satellite-internet/) for future systems have not been able to address the vulnerabilities current terminals have. In some extreme cases, satellite signals might be [jammed](https://ontheradar.csis.org/issue-briefs/satellite-jamming/) to prevent citizens from accessing a service. Domestic regulations pose another hurdle. States maintain [jurisdiction](https://www.itu.int/en/mediacentre/backgrounders/Pages/Regulation-of-Satellite-Systems.aspx) over the radiofrequency spectrum within their borders, and can use licensing and regulatory processes to control what type of [connectivity systems](https://www.globalrescue.com/common/blog/detail/where-satellite-phone-illegal/) are available to its citizens and foreign visitors.

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="benefits">Opportunities</h2></summary>

*Satellites can have positive impacts when used to further democracy, human rights and governance. Read below to learn how to more effectively and safely think about satellite use in your work.*

<details class="subsection" open markdown="1">
<summary>Skip a Step</summary>

Many citizens in digital deserts are now able to bypass traditional connectivity methods and [leapfrog](https://www.voanews.com/a/satellites-could-beam-poorest-nations-out-of-digital-desert-/6990599.html) to benefitting from satellite-enabled connectivity. Improved internet connectivity provides a new avenue for citizens to benefit from civil services and engage in political discourse. Internet access can be expanded without needing expensive and intensive local infrastructure projects.

</details>

<details class="subsection" open markdown="1">
<summary>Digital Inclusion</summary>

Satellite data and services have agricultural uses beyond crop monitoring and resource optimization. Smallshare farmers, especially in LMICs without established banking infrastructure, are often excluded from traditional financial markets that [only provide credit](https://jfin-swufe.springeropen.com/articles/10.1186/s40854-018-0112-2) and not savings, loans, or other services. [Women](/technologies/gender/) are also [disproportionately affected](https://www.ilo.org/empent/areas/social-finance/WCMS_737729/lang--en/index.htm) by financial exclusion. Innovative lenders like the [Harvesting Farmers Network](https://www.harvesting.co/about-us) use satellite technologies and remote sensing to address these gaps and help underserved agricultural producers. Earth-observation data can be used to assess agricultural productivity, helping lenders move beyond requiring a paper trail or other documentation and reducing barriers to financial market access.

Access to banking through satellite-enabled connectivity addresses populations beyond smallshare agricultural producers. Satellite connectivity helps [geographically isolated](https://www.pna.gov.ph/articles/1156722) populations utilize [financial services](https://ticotimes.net/2022/07/15/how-itellum-contributes-to-the-growth-of-costa-rica). Satellites are helping un- or underserved populations across sub-Saharan Africa access [banking](https://www.esa.int/Applications/Connectivity_and_Secure_Communications/Banking_on_satellites_in_Africa), while Mexico has [partnered](https://www.hughes.com/resources/insights/connecting-unconnected/mexicos-efforts-deepen-financial-inclusion-start) with commercial satellite internet providers to achieve similar digital financial inclusion goals.

</details>

<details class="subsection" open markdown="1">
<summary>More Data, Less Hardware</summary>

Satellites may be expensive systems, but access to satellite services and data need not be a prohibitively large financial outlay. Satellite operators sometimes make data collected by their systems free to the public. This practice is common across government and industry. For example, the United States’ National Aeronautics and Space Administration provides a variety of [free datasets](https://data.nasa.gov/) to support an open and collaborative scientific culture around the world. Satellite industry actors take a slightly different approach to open data. Some commercial entities like Maxar have a long history of [providing](https://www.maxar.com/open-data) free and open data in times of crisis or after disasters to assist humanitarian responses.

Open sharing of satellite data across borders helps researchers tackle public health issues. Yet, there are still opportunities to better use satellite data. There is room to [improve](https://www.sciencedirect.com/science/article/abs/pii/S1353829206000244) both the collection of remote sensing data and how we use that satellite-derived data. It is important for end-users to understand the effects of [data preprocessing](https://www.sciencedirect.com/science/article/abs/pii/S0303243418303453), as preprocessing can both help and hinder analyses. [Different](https://earth.esa.int/eogateway/documents/20142/37627/SPOTScene-SPOTView-preprocessing-levels.pdf) techniques can affect the utility of satellite data, sometimes streamlining the analytical process and eliminating the need for in-house expertise. On the other hand, receiving preprocessed data could limit the sophistication of the final analysis. When available, raw data might be the best option if an organization has the technical capacity and time to process the data. Thus, it is important to use imagery and remote sensing data that fit both an organization’s purpose and technical expertise.

{% include figure image_path="/assets/images/satellite/satellite-phytoplankton.png" alt="Color-enhanced image of phytoplankton in the Patagonian Shelf Break" caption="A color-enhanced image of phytoplankton in the Patagonian Shelf Break, taken by the Suomi National Polar Orbiting Partnership Satellite Source: https://www.nasa.gov/image-article/colorful-plankton-full-patagonian-waters/" %}

</details>

<details class="subsection" open markdown="1">
<summary>South-South Cooperation and Rejecting Post-Colonial Expectations</summary>

More and more countries are participating in developing satellite technology or utilizing the data from satellites, including those in the Global South. Many of these governments are collaborating or partnering with established industrial actors or other more advanced spacefaring nations. As more LMICs develop their local capacities, they also expand the potential for deeper South-South cooperation. Furthermore, the Global South can push back against colonial narratives by investing in satellite and space systems. States with colonial histories can push past expectations that they should base their economies on natural-resource extraction or other rudimentary products by delivering highly technical assets like satellites on a global scale.

{% include figure image_path="/assets/images/satellite/satellite-amazonia.png" alt="Amazonia-1, Brazil’s first satellite, launching from Sriharikota in India" caption="Amazonia-1, Brazil’s first satellite, launching from Sriharikota in India Source: http://www.inpe.br/amazonia1/img/galeria/66.jpg" %}

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="risks">Risks</h2></summary>

*The use of emerging technologies can also create risks in civil society programming. Read below about how to discern possible dangers associated with satellites in DRG work, as well as how to mitigate unintended – and intended – consequences.*

<details class="subsection" open markdown="1">
<summary>Onerous Regulation</summary>

Arranging satellite connectivity is not as simple as turning a device on – broadcasters must receive specific authorizations and licenses from a country’s government to beam connectivity into their territory. Well-meaning but onerous government bureaucratic processes may delay when a population could start to benefit from satellite connectivity. In other cases, political interests might prevent satellite operators from serving a population in an attempt to control citizens’ access to information or opposition campaigns.

</details>

<details class="subsection" open markdown="1">
<summary>Signal Vulnerability</summary>

Satellite signals are vulnerable to interference, even if a satellite operator has full license to operate in a country. Signals are susceptible to both political and physical interference. Governments could choose to revoke licenses, effectively ending a satellite operator’s ability to legally provide connectivity services within a country’s borders with little to no warning. The bureaucratic hoops a service provider must jump through to receive a license are often more onerous than the process for a government to revoke a satellite connectivity provider’s right to broadcast a signal. There are few best practices or exemplary guidelines on what constitutes a reason to revoke a license, so each state is a unique case. It is not clear that many states have made thoughtful progress on understanding why and under what circumstances a satellite provider would lose a license to operate.

</details>

<details class="subsection" open markdown="1">
<summary>Overreliance</summary>

Just as a government could revoke a license, so too could a commercial company stop providing satellite services. Civil society must therefore be wary of becoming overly reliant on a single provider, lest this provider decide to cut service. A provider may cease serving a country for many reasons, including financial difficulties or political motivations. For example, Starlink connectivity was impeded, if not [turned off entirely](https://www.reuters.com/world/europe/musk-says-he-refused-kyiv-request-use-starlink-attack-russia-2023-09-08/), in Ukraine during the war with Russia.

Actors in civil society who wish to work with other entities for satellite projects should also be careful to not become overly dependent on partners that hold overwhelming leverage over a project. The incentives that motivate technology transfer and the sharing of expertise are not always aligned among partners. Alignment issues can cause friction and affect the benefits of a project. This risk is also likely to be relevant in state-to-state interactions.

</details>

<details class="subsection" open markdown="1">
<summary>Unethical Data Access</summary>

In the wrong hands, satellite data could be used for a variety of malevolent purposes. Location data, maps, or logs of when a device was transmitting a signal to a satellite could be [used](https://www.psu.edu/news/research/story/researchers-detail-privacy-related-legal-ethical-challenges-satellite-data/) by bad actors to erode one’s physical privacy. Satellite connectivity providers may sell users’ data, but some types of sensitive data could be obtained by third parties with sophisticated collection techniques. Few countries have established robust domestic regulations to limit the negative effects of electronic surveillance of satellite-enabled connectivity.

</details>

<details class="subsection" open markdown="1">
<summary>Financial Burden</summary>

Even with the attendant risks of overreliance, partnerships with commercial entities or foreign states may be necessary due to the high cost of developing and launching satellites. While advancements in manufacturing and launch have reduced the costs of deploying and operating a satellite, fit-for-purpose systems are still often prohibitively expensive. This is especially salient in light of states that have limited fiscal space and an obligation to address other social issues.

</details>

<details class="subsection" open markdown="1">
<summary>Talent Retention</summary>

States that do make a concerted effort to develop a satellite industry or provide state-supported satellite services for their citizens might also face challenges in retaining technical capacity. It is difficult for low- and middle-income countries to keep well-trained engineers and other professionals engaged in domestic satellite issues. These issues are even more acute when citizens are reliant on foreign partners and do not see pathways to growth and productivity at home. This problem is also exacerbated by the fact that government salaries cannot hope to match salaries in the private sector for tech experts. Without a domestic talent pool to draw from, states risk not being able to advocate for themselves in both negotiations for technical services and multilateral forums on space governance and norm setting.

</details>

<details class="subsection" open markdown="1">
<summary>Lack of Multilateral Governance</summary>

New paradigms like megaconstellations threaten future generations’ ability to benefit from technologies in Earth’s orbits. This risk of orbital overcrowding is similar to terrestrial-environmental-sustainability principles. Earth’s orbits may be massive in terms of total volume, but orbits are finite resources. There is a fine line between maximizing the uses of Earth’s orbits and launching so many objects into space that no satellite can operate safely. This overcrowding issue affects all of humanity, but is particularly acute for emerging or aspirational spacefaring states that may be forced to operate in a high-risk environment, having missed out on a window of opportunity to take their first steps in space during a relatively safer period of time. Such a situation has secondary effects – those states that are unable to safely commence their space activities are also less likely to be able to demonstrate and reinforce normative expectations for responsible behaviors. Pathways for participating in the current multilateral space governance processes are made more challenging by not having a demonstrated space capability.

There are few global rules that support sustainable and equitable uses of space. Some states have [recently adopted](https://spacenews.com/fcc-approves-new-orbital-debris-rule/) more stringent regulations on how companies can use space, but the uncoordinated effort of a few states is unlikely to ensure humanity’s access to a low-risk orbital environment for generations to come. Achieving these space sustainability goals is a global endeavor that requires multilateral cooperation.

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="questions">Questions</h2></summary>

*To understand the implications of satellite used in your work, ask yourself these questions:*

1. Are there barriers that prevent the benefits of satellites from being leveraged in your country? What are they? Funding? Expertise? Lack of local governance?

2. Are satellite-derived data or services tailored to your specific needs?

3. How competitive is the market for satellite services in your area, and how does this competition, or lack thereof, affect the cost of accessing satellite services?

4. Are the connectivity-enabling satellites you plan to use up to date on cyber security measures?

5. What types of ground station(s) does the space system use, and is that infrastructure sufficiently secured from seizure or tampering?

6. Does the satellite owner or operator adhere to or promote sustainable uses of space?

7. What structural or regulatory changes must be enacted within your country of interest to extract the greatest value from a satellite system?

8. How have satellite systems been implemented in other states and, if so, are there ways to avoid or overcome challenges prior to implementation?

9. How can your use of satellite services or data promote the adoption of nascent international behaviors that would conserve your ability to access space services over the long term?

10. Are you creating risky dependencies? How trustworthy and stable are the organizations you are relying on? Do you have a backup plan?

11. Are the applications you are accessing through satellite connectivity secure and safe?

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="casestudies">Case Studies</h2></summary>

<details class="subsection" open markdown="1">
<summary>Vanuatu voting registration</summary>

The United Nations Development Programme (UNDP) and the United Nations Satellite Centre (UNOSAT) partnered on an initiative to assist Vanuatu to register voters in preparation for [Vanuatu’s 2021 provincial elections](https://unitar.org/sustainable-development-goals/united-nations-satellite-centre-unosat/our-portfolio/satellite-imagery-support-civil-voter-registries-verification-and-validation). UNOSAT used satellite data to develop the first complete dataset to represent all villages in the archipelago. This data was used in concert with measurements of voter turnout to quantify the impact of polling-station locations. Satellite data were used to locate difficult-to-reach populations and maximize voter turnout. Using satellite data helped streamline election-related work and reduced the burden on election officials.

</details>

<details class="subsection" open markdown="1">
<summary>Partnerships to Provide Imagery in Support of Peace</summary>

Satellites’ abilities to capture overhead imagery is especially valuable in documenting human-rights violations in states that restrict activists’ and inspectors’ access. A recent partnership between Human Rights Watch and Planet, a US-based company that operates Earth-observation satellites, [enables activist groups to hold national leadership accountable](https://www.hrw.org/news/2017/11/30/new-satellite-imagery-partnership). In this case, Human Rights Watch analyzed satellite images of Myanmar provided by Planet to [confirm](https://www.hrw.org/news/2017/10/17/burma-new-satellite-images-confirm-mass-destruction) the burning of ethnically Rohingya villages. The frequent collection of satellite imagery showed that several dozen villages were burned, contradicting Myanmar leadership’s declarations that the state-sponsored clearance operations had ended. Activists used this uncovered truth to call for an urgent cessation of violence and support the delivery of humanitarian aid.

</details>

<details class="subsection" open markdown="1">
<summary>Satellite Television</summary>

Satellites enable many forms of mass communication, including television. While television is a diversion or luxury in many places around the world, it is also a [powerful tool](https://www.nytimes.com/2019/07/25/upshot/social-effects-television.html) for shaping political discourse. Satellite television can provide citizenry with programming from around the globe, expanding horizons beyond local programming. Satellite television came to India in 1991 after years of state control over broadcast media. On the one hand, the format of receiving satellite internet was a marker of modernism, while on the other hand, the programming it provided became a societal phenomenon. Satellite television brought more than 300 new channels to India, nurturing cultural engagement and supporting how citizens considered engaging with each other and with the state. This was especially liberating in the post-colonial context, as Indian society now controlled their media outlets and showcased considerations of social identity through satellite television. For more information, please see [*Television in India: Satellites, politics, and cultural change*](https://books.google.com/books?id=Ep2iOKyNuBMC&printsec=frontcover#v=onepage&q&f=false).

</details>

<details class="subsection" open markdown="1">
<summary>Servir Ecologic Work</summary>

Through [the Servir program](https://servirglobal.net/services/ecosystem-services-modeling-amazons-forest-agricultural-interface), a collaborative initiative led by the United States Agency for International Development and the U.S. National Aeronautics and Space Administration, U.S. government agencies partner with local organizations in affected regions to use satellite data to design solutions to tackle environmental challenges around the world. Among many other contributions, the Servir team is working in concert with partners in Peru and [Brazil](https://www.embrapa.br/amazonia-oriental) to use satellite and geospatial data in precise maps to help inform decisions about agricultural and environmental policies. This work supports stakeholder efforts to understand the complex interface between agriculture productivity and environmental sustainability. The results are used to design policy incentives that promote sustainable farming of cocoa and palm oil. Local stakeholders including the farming communities can use the satellite-derived data to optimize their land use.

</details>

<details class="subsection" open markdown="1">
<summary>South-South Cooperation on Agricultural Monitoring</summary>

Satellites are invaluable tools in agricultural development. The [CropWatch program](https://unctad.org/project/cropwatch-innovative-cooperation-programme), initiated by the Chinese Academy of Sciences, works to provide LMICs with access to data collected by satellites and training for using these data for their specific needs. The CropWatch program supports agricultural monitoring and enables states to better prepare for food security challenges. States have been able to engage with each other through extensive training programs, allowing for South-South collaboration on shared issues. The data collected through CropWatch can be tailored to accommodate local requirements.

</details>

<details class="subsection" open markdown="1">
<summary>Access to a Voice</summary>

Clandestine use of satellite internet has allowed protesters in Iran to [access the internet via alternate methods](https://time.com/6249365/iran-elon-musk-starlink-protests/). The Iranian government exercises close control over traditional methods of accessing the internet to stifle protests and civil activism. These methods of controlling or limiting free speech, democratic activism, and civil organization are yet to be effective in limiting citizens’ access to satellite internet, provided by services like [Starlink](https://www.reuters.com/technology/elon-musk-says-around-100-starlinks-now-active-iran-2022-12-26/). The Iranian government still exercises some control over satellite internet in the country – ground-station terminals need to be [smuggled](https://www.wsj.com/articles/irans-online-crackdown-prompts-smuggling-of-starlink-kits-11671714080) into the borders to provide service to activists.

</details>

<details class="subsection" open markdown="1">
<summary>Amnesty Decode Darfur Project</summary>

Satellites help confirm ground truths. Amnesty International has a long history of using satellite imagery to produce credible evidence of human-rights abuses. This project called for digital volunteers to map Darfur and identify potentially vulnerable populations. The next phase of the project compared satellite imagery of the same locations taken at different times to pinpoint evidence of attacks by the Sudanese government and associated security forces. Amnesty maintains its own [in-house](https://citizenevidence.org/category/method/remote-sensing/) satellite-imagery-analysis team to [corroborate](https://www.amnesty.org/en/latest/news/2016/01/burundi-satellite-evidence-supports-witness-accounts-of-mass-graves/) on-the-ground accounts of violence, but this project showed that even amateur volunteer analysis of satellite imagery can be a viable way to investigate human-rights abuses and [hold states accountable](https://unitar.org/sustainable-development-goals/united-nations-satellite-centre-unosat/our-portfolio/satellite-imagery-evidence-international-justice-proceedings).

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="references">References</h2></summary>

*Find below the works cited in this resource.*

- Abraham, T.W. (2018). [Estimating the effects of financial access on poor farmers in rural northern Nigeria](https://doi.org/10.1186/s40854-018-0112-2). Financial Innovation, SpringerOpen.
- American Association for the Advancement of Science, (2013). [Satellite Imagery Analysis for Environmental Monitoring: Turkmenbashi, Turkmenistan](https://www.aaas.org/resources/satellite-imagery-analysis-environmental-monitoring-turkmenbashi-turkmenistan).
- Amnesty International, (2016). [Burundi: Satellite evidence supports witness accounts of mass graves](https://www.amnesty.org/en/latest/news/2016/01/burundi-satellite-evidence-supports-witness-accounts-of-mass-graves/).
- Amnesty International, [Decode Darfur](https://decoders.amnesty.org/projects/decode-darfur).
- BIRDS Project Team, [BIRDS Project Newsletter](https://birds1.birds-project.com/JGMNB_NEWSLETTER_NO1.pdf).
- Congressional Budget Office, [Large Constellations of Low-Altitude Satellites: A Primer](https://www.cbo.gov/publication/59175).
- CSIS, [Space Launch to Low Earth Orbit: How Much Does It Cost?](https://aerospace.csis.org/data/space-launch-to-low-earth-orbit-how-much-does-it-cost/)
- Driven Data, [Tick Tick Bloom: Harmful Algal Bloom Detection Challenge](https://www.drivendata.org/competitions/143/tick-tick-bloom/page/650/#satellite-imagery).
- ESA, [Space Debris: Assessing the risks](https://www.esa.int/Enabling_Support/Operations/Space_debris_assessing_the_risk).
- European Space Agency (ESA), [Banking on satellites in Africa](https://www.esa.int/Applications/Connectivity_and_Secure_Communications/Banking_on_satellites_in_Africa).
- Federation of American Scientists, [How Do You Clean Up 170 Million Pieces Of Space Junk?](https://fas.org/publication/how-do-you-clean-up-170-million-pieces-of-space-junk/)
- Global Rescue, [Where Is Your Satellite Phone Illegal?](https://www.globalrescue.com/common/blog/detail/where-satellite-phone-illegal/)
- Hughes, [Mexico’s Efforts to Deepen Financial Inclusion Start with Satellite](https://www.hughes.com/resources/insights/connecting-unconnected/mexicos-efforts-deepen-financial-inclusion-start).
- Human Rights Watch, [Burma: New Satellite Images Confirm Mass Destruction](https://www.hrw.org/news/2017/10/17/burma-new-satellite-images-confirm-mass-destruction).
- Human Rights Watch, [New satellite imagery partnership](https://www.hrw.org/news/2017/11/30/new-satellite-imagery-partnership).
- Intelsat, [“Halo Indonesia”: Bringing Connectivity to Dispersed Island Communities](https://www.intelsat.com/resource/case-study/halo-indonesia-bringing-connectivity-to-dispersed-island-communities/).
- ITU, [Regulation of satellite systems](https://www.itu.int/en/mediacentre/backgrounders/Pages/Regulation-of-Satellite-Systems.aspx).
- Jiaxiong, Yao, (2019). [Illuminating Economic Growth.](https://www.imf.org/en/Publications/fandd/issues/2019/09/satellite-images-at-night-and-economic-growth-yao) IMF, Finance & Development.
- Kitron, U. (2002). [Remote Sensing and Geographic Information Systems in Epidemiology.](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2730234/) Emerg Infect Dis.
- Marshall Burke, et al. (2022). [How satellites and AI can fix development data problems](https://www.brookings.edu/articles/how-satellites-and-ai-can-fix-development-data-problems/). Brookings Institution.
- McKnight, D., et al., (2021). [Identifying the 50 statistically-most-concerning derelict objects in LEO.](https://doi.org/10.1016/j.actaastro.2021.01.021) Acta Astronautica.
- Nalin Mehta, (2008). [Television in India: Satellites, Politics and Cultural Change](https://books.google.com/books?id=Ep2iOKyNuBMC&printsec=frontcover#v=onepage&q&f=false). Routledge.
- Phiri, D., et al., (2018). [Effects of pre-processing methods on Landsat OLI-8 land cover classification using OBIA and random forests classifier.](https://doi.org/10.1016/j.jag.2018.06.014) International Journal of Applied Earth Observation and Geoinformation.
- Pignocchino, G., Pezzoli, A., Besana, A. (2022). [Satellite Data and Epidemic Cartography: A Study of the Relationship Between the Concentration of NO2 and the COVID-19 Epidemic.](https://doi.org/10.1007/978-3-030-94426-1_5) Communications in Computer and Information Science, vol 1507. Springer, Cham.
- Read, A. & Wert, K. (2022). [Broadband Access Still a Challenge in Rural Affordable Housing.](https://www.pewtrusts.org/en/research-and-analysis/articles/2022/12/08/broadband-access-still-a-challenge-in-rural-affordable-housing) The Pew.
- Royal Aeronautical Association, [Electric thrusters promise space revolution](https://www.aerosociety.com/news/electric-thrusters-promise-space-revolution/).
- Secure World Foundation. [Space Sustainability: A practical guide.](https://swfound.org/media/206407/swf_space_sustainability_booklet_2018_web.pdf)
- Sorek-Hamer, M., Just A.C., Kloog I. (2016). [Satellite remote sensing in epidemiological studies.](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4844834/) Curr Opin Pediatr.
- The National Centre for Space Studies (CNES), [Preprocessing levels and location accuracy](https://earth.esa.int/eogateway/documents/20142/37627/SPOTScene-SPOTView-preprocessing-levels.pdf)
- Union of Concerned Scientists. [UCS Satellite Database.](https://www.ucsusa.org/resources/satellite-database)
- Velkovsky, J. et al., (2019). [Satellite Jamming.](https://ontheradar.csis.org/issue-briefs/satellite-jamming/) On the radar, CSIS.
- Vincent Herbreteau, V., et al., (2007). [Thirty years of use and improvement of remote sensing, applied to epidemiology: From early promises to lasting frustration.](https://doi.org/10.1016/j.healthplace.2006.03.003) Health & Place.

</details>

<details class="section" markdown="1">
<summary><h2 id="resources">Additional Resources</h2></summary>

- Beekhuizen, A.N., (2021). [Satellites & Hong Kong’s Independence: How the Trade of Commercial Satellites Impacts Democracy Abroad and National Security at Home.](https://repository.law.miami.edu/umiclr/vol28/iss1/7/) MIA Int’l & Comp. L.
- Burke, M., et al., (2022). [Using Satellite Imagery to Understand and Promote Sustainable Development](https://hai.stanford.edu/policy-brief-using-satellite-imagery-understand-and-promote-sustainable-development). Human-Centered AI Policy Briefs. Stanford University.
- Card, B., et al. (2015). [Satellite Imagery Interpretation Guide: Intentional Burning of Tukuls.](https://hhi.harvard.edu/publications/satellite-imagery-interpretation-guide-intentional-burning) Signal Program on Human Security and Technology, Harvard Humanitarian Initiative.
- Gur, AB., Kulesza, J., (2021). [Activated! Public dissent, internet access and satellite broadband.](https://policyreview.info/articles/news/activated-public-dissent-internet-access-and-satellite-broadband/1685) Internet Policy Review.
- Hallet, L.L., Lefort, M.V. (2023). [Democracy Through Connectivity: How Satellite Telecommunication Can Bridge the Digital Divide in Latin America.](https://link.springer.com/chapter/10.1007/978-3-031-20675-7_3) In: Froehlich, A. (eds) Space Fostering Latin American Societies. Southern Space Studies. Springer, Cham.
- NASA, [How to Interpret a Satellite Image: Five Tips and Strategies](https://earthobservatory.nasa.gov/features/ColorImage).

[Back to top](#top)

</details>
