---
title: "Digital IDs"
description: "Digital IDs are identification systems that rely on digital technology. Biometric technology is one kind of tool often used for digital identification: biometrics allow people to prove their identity based on a physical characteristic or trait (biological data)."
excerpt: ""
header:
  overlay_color: "#efec8e"
  overlay_filter: "0"
  overlay_image: /assets/images/tech/digitalIDs-1200x619.png
teaser: /assets/images/tech/digitalIDs-1200x619.png
tags:
  - "Design with the User"
  - "Design for Scale"
  - "Build for Sustainability"
  - "Use Open Standards, Open Data, Open Source, and Open Innovation"
  - "Address Privacy & Security"
  - "SDG 1: No Poverty"
  - "SDG 3: Good Health and Well-Being"
  - "SDG 16: Peace, Justice and Strong Institutions"
see_also:
  - blockchain
---

<details class="section" open markdown="1">
<summary><h2 id="what-is">What are digital IDs?</h2></summary>

{% include figure image_path="/assets/images/digital-ids/36535688023_cac2608a05_c.jpg" alt="Families displaced by Boko Haram violence in Maiduguri, Northeast Nigeria" caption="Families displaced by Boko Haram violence in Maiduguri, Northeast Nigeria. Implementation of a digital ID system requires informed consent from participants. Photo credit: USAID." %}

Digital IDs are identification systems that rely on digital technology. Biometric technology is one kind of tool often used for digital identification: biometrics allow people to prove their identity based on a physical characteristic or trait (biological data). Other forms of digital identification include cards and mobile technologies. This resource, which draws on the work of The Engine Room, will look at different forms and the implications of digital IDs, with a particular focus on biometric IDs, including their integration with health systems and their potential for e-participation.

As The Engine Room notes, biometrics are not new (photographs have been used in the humanitarian sector for years), but current discourse commonly means fingerprints, face prints and iris scans, and as technology advances, voice prints, retinal scans, vein patterns, tongue prints, lip movements, ear patterns, gait and DNA can also be used for authentication and identification.

<details class="subsection" open markdown="1">
<summary><img class="section-icon" src="/assets/images/icons/icn-definitions-book.png" alt="">Definitions</summary>

**Biometric Data:** automatically measurable, distinctive physical characteristics or personal traits used to identify or verify the identity of an individual.

**Consent:** Article 4(11) of the General Data Protection Regulation (GDPR) defines consent: “Consent of the data subject means any freely given, specific, informed and unambiguous indication of the data subject’s wishes by which he or she, by a statement or by a clear affirmative action, signifies agreement to the processing of personal data relating to him or her.” See also the [Data Protection resource](/technologies/data-protection/).

**Data Subject:** the individual whose data is collected.

**Digital ID:** an electronic identity-management system used to prove an individual’s identity or their right to access information or services.

**E-voting:** an election system that allows a voter to record their secure and secret ballot electronically.

**Foundational Biometric Systems:** systems that supply general identification for official uses, like national civil registries and national IDs.

**Functional Biometric Systems:** systems that respond to a demand for a particular service or transaction, like voter IDs, health records, or financial services.

**Identification/One-to-Many Authentication:** using the biometric identifier to identify the data subject from within a database of other biometric profiles.

**Immutability:** the quality of a characteristic that does not change over time (for example, DNA).

**Portable Identity:** an individual’s digital ID credentials may be taken with them beyond the initial issuing authority, to prove official identity for new user relationships/entities, without having to repeat verification each time.

**Self-Sovereign Identity:** a digital ID that gives the data subject full ownership over their digital identity, guaranteeing them lifetime portability, independent from any central authority.

**Uniqueness:** a characteristic that sufficiently distinguishes individuals from one another. Most forms of biometric data are singularly unique to the individual involved.

**Verification/One-to-One Authentication:** using the biometric identifier to confirm that the data subject is who they claim to be.

</details>

</details>

<details class="section" markdown="1">
<summary><h2 id="how-it-works">How do digital IDs work?</h2></summary>

{% include figure image_path="/assets/images/digital-ids/48050290908_2f28a3d394_c.jpg" alt="Young Iraqi woman at the Harsham IDP camp in Erbil, Iraq" caption="Young Iraqi woman pictured at the Harsham IDP camp in Erbil, Iraq. Digital IDs and biometrics have potential to facilitate the voting process. Photo credit: Jim Huylebroek for Creative Associates International." %}

There are three primary categories of technology used for digital identification: biometrics, cards, and mobile. Within each of these areas, a wide range of technologies may be used.

The [NIST](https://pages.nist.gov/800-63-3/sp800-63b.html) (National Institute of Standards and Technology, one of the primary international authorities on digital IDs) identifies three parts of how the digital ID process works.

<details class="subsection" open markdown="1">
<summary>Part 1: Identity proofing and enrollment</summary>

This is the process of binding the data on the subject’s identity to an authenticator, which is a tool that is used to prove their identity.

- With a biometric ID, this involves collecting the data (through an eye scan, fingerprinting, submitting a selfie, etc.), verifying that the person is who they claim to be, and connecting the individual to an identity account (profile).
- With a non-biometric ID, this involves giving the individual a tool (an authenticator) they can use for authentication, like a password, a barcode, etc.

</details>

<details class="subsection" open markdown="1">
<summary>Part 2: Authentication</summary>

This is the process of using the digital ID to prove identity or access services.

**Biometric authentication:** There are two different types of biometric authentication.

- Biometric Verification (or One-to-One Authentication) confirms that the person is who they say they are. This allows organizations to determine, for example, that a person is entitled to certain food, vaccine, or housing.
- Biometric Identification (or One-to-Many Authentication) is used to identify an individual from within a database of biometric profiles. Organizations may use biometrics for identification to prevent fraudulent enrollments and to “de-duplicate” lists of people. [One-to-many](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf) authentication systems pose more risks than one-to-one systems because they require a larger amount of data to be stored in one place and because they lead to more false matches. (Read more in the [Risks section](#risks).)

The chart below synthesizes the advantages and disadvantages of different biometric authentication tools. For further details, see the World Bank’s “[Technology Landscape for Digital Identification (2018)](http://documents1.worldbank.org/curated/en/199411519691370495/Technology-Landscape-for-Digital-Identification.pdf).”

| Biometric tool | Advantages | Disadvantages |
| --- | --- | --- |
| Fingerprints | Less physically/personally invasive; advanced and relatively affordable method | Not fully inclusive: some fingerprints are harder to capture than others |
| Iris scan | Fast, accurate, inclusive, and secure | More expensive technology; verification requires precise positioning of data subject; can be misused for surveillance purposes (verification without data subject’s permission) |
| Face recognition | Relatively affordable | Prone to error; can be misused for surveillance purposes (verification without data subject’s permission); not enough standardization among technology suppliers, which could lead to vendor lock-in |
| Voice recognition | Relatively affordable; no concerns about hygiene (unlike some other biometrics that involve touch) | Collection process can be difficult and time-consuming; technology is difficult to scale |
| Behavior recognition, also known as “soft biometrics” (i.e., a person’s gait, how they write their signature) | Can be used in real time | Prone to error; not yet a mature technology; can be misused for surveillance purposes (verification without data subject’s permission) |
| Vascular recognition (a person’s distinct pattern of veins) | Secure, accurate, and inclusive technology | More expensive; not yet a mature technology and not yet widely understood; not interoperable/data are not easily portable |
| DNA profiling | Secure; accurate; inclusive; useful for large populations | Collection process is long; technology is expensive; involves extremely sensitive information which can be used to identify race, gender, and family relationships, etc. that could put the individual at risk |

**Non-biometric authentication:** There are two common forms of digital ID that are not based on physical characteristics or traits, which also have authentication methods. Digital ID cards and digital ID applications on mobile devices can also be used to prove identity or to access services or aid (much like a passport, residence card, or driver’s license).

- **Cards:** These are a common digital identifier, which can rely on many kinds of technology, from microchips to barcodes. Cards have been in use for a long time which makes them a mature technology, but they are also less secure because they can be lost or stolen. “Smart cards” exist in the form of an embedded microchip combined with a password. Cards can also be combined with biometric systems. For example, [Mastercard and Thales](https://www.biometricupdate.com/202001/mastercard-certifies-first-contactless-biometric-payment-card-from-thales-and-fingerprint-cards) began offering cards with fingerprint sensors in January 2020.
- **Apps on mobile devices:** Digital IDs can be used on mobile devices by relying on a password, a “cryptographic” (specially encoded) SIM card, or a “Smart ID” app. These methods are fairly accurate and scalable, but they have security risks and also risks over the long term due to reliance on technology providers: the technology may not be interoperable or may become outdated (see Privatization of ID and Vendor Lock-In in the [Risks section](#risks)).

</details>

<details class="subsection" open markdown="1">
<summary>Part 3: Portability and interoperability</summary>

Digital IDs are usually generated by a single issuing authority (NGO, government entity, health provider, etc.) for an individual. However, **portability** means that digital ID systems can be designed to allow the person to use their ID elsewhere than with the issuing authority — for example with another government entity or non-profit organization.

To understand interoperability, consider different email providers, for instance, Gmail and Yahoo Mail: these are separate service providers, but their users can send emails to one another. Data portability and interoperability are critical from a fundamental rights perspective, but it is first necessary that different networks (providers, governments) be interoperable with one another to allow for portability. Interoperability is increasingly important for providing services within and across countries, as can be seen in the [European Union and Schengen community](https://ec.europa.eu/jrc/en/news/biometrics-and-schengen-information-system-fostering-identification-capabilities), the East African community, and [the West African ECOWAS community](https://www.biometricupdate.com/201811/five-ecowas-member-states-select-sps-for-biometric-national-id-cards).

[Self-Sovereign Identity (SSI)](http://www.lifewithalacrity.com/2016/04/the-path-to-self-soverereign-identity.html) is an important, emerging type of digital ID that gives a person full ownership over their digital identity, guaranteeing them lifetime portability, independent from any central authority. The Self-Sovereign Identity model aims to remove the trust issues and power imbalances that generally accompany digital identity, by giving a person full control over their data.

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="relevance">How are digital IDs relevant in civic space and for democracy?</h2></summary>

People across the world who are not [identified](http://documents1.worldbank.org/curated/en/953621531854471275/Global-ID-Coverage-Barriers-and-Use-by-the-Numbers-Insights-from-the-ID4D-Findex-Survey.pdf) by government documents face significant barriers to receiving government services and humanitarian assistance. Biometrics are widely used by donors and development actors to identify individuals and connect them with services. Biometric technology can increase access to finance, healthcare, education, and other critical services and benefits. It can also be used for voter registration and in facilitating civic participation.

{% include figure image_path="/assets/images/digital-ids/31164370055_33f55b860e_c.jpg" alt="A resident of the Garin Wazam site in Niger exchanges her e-voucher for food" caption="Resident of the Garin Wazam site in Niger exchanges her e-voucher with food. Biometric technology can increase access to critical services and benefits. Photo credit: Guimba Souleymane, International Red Cross Niger." %}

The United Nations High Commissioner for Refugees (UNHCR) began its global Biometric Identity Management System (“BIMS”) in 2015, and the following year the [World Food Program](https://www.wfp.org/news/wfp-introduces-innovative-iris-scan-technology-provide-food-assistance-syrian-refu) began using biometrics for multiple purposes, including refugee protection, cash-based interventions, and voter registration. In recent years, a growing preference in aid delivery for cash-based interventions has been part of the push towards digital IDs and biometrics, as these tools can facilitate monitoring and reporting of assistance distribution.

The automated nature of digital IDs brings many new challenges, from gathering meaningful informed consent, to guaranteeing personal security and organization-level security, to potentially harming human dignity and increasing exclusion. These technical and societal issues are detailed in the [Risks section](#risks).

<details class="subsection" open markdown="1">
<summary>Ethical Principles for Biometrics</summary>

Founded in July 2001 in Australia, the [Biometrics Institute](https://www.biometricsinstitute.org/) is an independent and international membership organization for the biometrics community. In [March of 2019](https://www.biometricupdate.com/201903/biometrics-institute-launches-ethical-principles-for-biometrics-to-guide-responsible-industry-behavior), they released seven “[Ethical Principles for Biometrics](https://www.biometricsinstitute.org/wp-content/uploads/Biometrics-Institute-Ethical-Principles-Final_1019.pdf).” In brief:

1. **Ethical behaviour:** members must act ethically even beyond the requirements of law, avoiding actions which harm people and their environment.
2. **Ownership of the biometric and respect for individuals’ personal data:** individuals have significant but not complete ownership of their personal data, especially biometrics, which must be treated with the utmost care by others even when shared.
3. **Serving humans:** technology should serve humans and take into account the public good, community safety and the net benefits to individuals.
4. **Justice and accountability:** openness, independent oversight, accountability and the right of appeal and appropriate redress.
5. **Promoting privacy-enhancing technology:** the highest quality of appropriate technology use, including accuracy, error detection and repair, robust systems and quality control.
6. **Recognising dignity and equal rights:** dignity and equal rights for all individuals and families as the foundation of freedom, justice and peace, in line with the Universal Declaration of Human Rights.
7. **Equality:** planning and implementing technology to prevent discrimination or systemic bias based on religion, age, gender, race, sexuality or other descriptors of humans.

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="benefits">Opportunities</h2></summary>

{% include figure image_path="/assets/images/digital-ids/8205547279_73be72f58a_c.jpg" alt="Biometric voter registration in Kenya" caption="Biometric voter registration in Kenya. Collection and storage of biometric data require strong data protection measures. Photo credit: USAID/Kenya Jefrey Karang’ae." %}

*If you are trying to understand the implications of digital IDs in your work environment, or are considering using aspects of digital IDs as part of your DRG programming, ask yourself these questions:*

<details class="subsection" open markdown="1">
<summary>Potential fraud reduction</summary>

Biometrics are frequently cited for their potential to reduce fraud and more generally manage financial risk by facilitating due diligence oversight and scrutiny of transactions. According to [The Engine Room](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf), these are frequently-cited justifications for the use of biometrics among development and humanitarian actors, but The Engine Room also found a lack of evidence to support this claim. It should not be assumed that fraud only occurs at the beneficiary level: the real problems with fraud may occur elsewhere in an ecosystem.

</details>

<details class="subsection" open markdown="1">
<summary>Facilitate E-Voting</summary>

Beyond the distribution of cash and services, the potential of digital IDs and biometrics is to facilitate the voting process. The right to vote, and to participate in democratic processes more broadly, is a fundamental human right. Recently, the use of biometric voter registration and biometric voting systems has become more widespread as a means of empowering civic participation and securing electoral systems, and protecting against voter fraud and multiple enrollments.

Advocates claim that e-voting can reduce the costs of participation and make the process more reliable. Meanwhile, critics claim that digital systems are at risk of failure, misuse, and security breach. Electronic ballot manipulation, poorly written code, or any other kind of technical failure could compromise the democratic process, particularly when there is no backup paper trail. For more, see “[Introducing Biometric Technology in Elections](https://www.idea.int/sites/default/files/publications/introducing-biometric-technology-in-elections.pdf)” (2017) by the International Institute for Democracy and Electoral Assistance, which includes detailed case studies on e-voting in Bangladesh, Fiji, Mongolia, Nigeria, Uganda, and Zambia.

</details>

<details class="subsection" open markdown="1">
<summary>Health Records</summary>

Securing electronic health records, particularly when care services are provided by multiple actors, can be very complicated, costly, and inefficient. Because biometrics link a unique verifier to a single individual, they are useful for patient identification, allowing doctors and health providers to connect someone to their health information and medical history. Biometrics have potential in vaccine distribution, for example, by being able to identify who has received specific vaccines (see the [case study](https://www.thenewhumanitarian.org/news-feature/2019/07/18/betting-biometrics-boost-child-vaccination-rates) by The New Humanitarian about Gavi technology).

Access to healthcare can be particularly complicated in conflict zones, for migrants and displaced people, or for other groups without their documented health records. With interoperable biometrics, when patients need to transfer from one facility to another for whatever reason, their digital information can travel with them. For more, see the [World Bank Group ID4D](http://documents1.worldbank.org/curated/en/595741519657604541/The-Role-of-Digital-Identification-for-Healthcare-The-Emerging-Use-Cases.pdf), “The Role of Digital Identification for Healthcare: The Emerging Use Cases” (2018).

</details>

<details class="subsection" open markdown="1">
<summary>Increased access to cash-based interventions</summary>

Digital ID systems have the potential to include the unbanked or those underserved by financial institutions in the local or even global economy. Digital IDs grant people access to regulated financial services by enabling them to prove their official identity. Populations in remote areas can benefit especially from digital IDs that permit remote, or non-face-to-face, identity proofing/enrollment for customer identification/verification. Biometrics can also make accessing banking services much more efficient, reducing the requirements and hurdles that beneficiaries would normally face. The WFP provides an example of a successful cash-based intervention: in 2017, it launched its first cash-based assistance for [secondary school girls](https://www.wfp.org/news/first-cash-assistance-secondary-girl-students-using-biometrics-fata) in northwestern Pakistan using biometric attendance data.

According to the [Financial Action Task Force](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html), by bringing more people into the regulated financial sector, biometrics further reinforce financial safeguards.

</details>

<details class="subsection" open markdown="1">
<summary>Improved distribution of aid and social benefits</summary>

Biometric systems can reduce much of the administrative time and human effort behind aid assistance, liberating human resources to devote to service delivery. Biometrics permit aid delivery to be tracked in real-time, which allows governments and aid organizations to respond quickly to beneficiary problems.

Biometrics can also reduce redundancies in social benefit and grant delivery. For instance, in 2015, the World Bank Group found that biometric digital IDs in Botswana achieved a 25 percent savings in pensions and social grants by identifying duplicated records and deceased beneficiaries. Indeed, the issue of “ghost” beneficiaries is a common problem. In 2019, the [Namibian Government Institutions Pension Fund](https://www.biometricupdate.com/201903/biometric-verification-required-for-namibian-pension-fund-recipients) (GIPF) began requiring pension recipients to register their biometrics at their nearest GIPF office and return to verify their identity three times a year. Of course, social-benefit distribution can be aided by biometrics, but it also requires human oversight, given the possibility of glitches in digital service delivery and the critical nature of these services (see more in the [Risks section](#risks)).

</details>

<details class="subsection" open markdown="1">
<summary>Proof of identity</summary>

Migrants, refugees, and asylum seekers often struggle to prove and maintain their identity when they relocate. Many lose the proof of their legal identities and assets — for example, degrees and certifications, health records, and financial assets — when they flee their homes. Responsibly-designed biometrics can help these populations reestablish and maintain proof of identity. For example in Finland, a blockchain startup called MONI has been working since 2015 with the Finnish Immigration Service to provide refugees in the country with a prepaid credit card backed by a digital identity number [stored on a blockchain](/technologies/blockchain/). The design of these technologies is critical: data should be distributed rather than centralized to prevent security risks and misuse or abuse that come with centralized ownership of sensitive information.

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="risks">Risks</h2></summary>

*The use of emerging technologies can also create risks in civil society programming. Read below on how to discern the possible risks associated with the use of digital ID tools in DRG work.*

<details class="subsection" open markdown="1">
<summary>Dehumanization of beneficiaries</summary>

The way that biometrics are regarded — bestowing an identity on someone as if they did not have an identity previously — can be seen as problematic and even dehumanizing.

As The Engine Room [explains](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf), discourse about the “identifiability” benefits of biometrics tends to conflate their role: aid agencies cannot “give” a beneficiary an identity, only record identifying features and check them against other records. Treating the acquisition of biometric data as constitutive of identity risks dehumanising beneficiaries, most of whom are already disempowered in their relationship with the humanitarian entities they rely on for survival. The report cites a Burmese refugee registering fingerprints in Malaysia in 2006 who said he did not know what it was for but did what UNHCR wanted, and a Congolese refugee in Malawi who, after biometric registration, told staff that he could now be someone.

</details>

<details class="subsection" open markdown="1">
<summary>Lack of informed consent</summary>

It is critical to obtain the informed consent of individuals in the process of biometric enrollment. But it’s rarely the case in humanitarian and development settings, given the many confusing technical aspects of the technology, language, and cultural barriers, etc. An agreement that is potentially [coerced](https://www.biometricupdate.com/202006/how-biometric-transparency-and-regulation-could-secure-privacy-prevent-exclusion-in-digital-identity), as illustrated by the case of the biometric registration program in Kenya, which was challenged in court after many Kenyans felt pressured into it, does not constitute consent. It is difficult to guarantee and even evaluate consent when the power imbalance between the issuing authority and the data subject is so substantial. Refugees, for instance, could feel they have no choice but to provide their information, because they are in a vulnerable situation.

Minors also face a similar risk of coerced or uninformed consent. As the Engine Room [pointed out](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf) in 2016, UNHCR has adopted the approach that refusing biometric registration amounts to refusing registration altogether, which constrains beneficiaries’ right to contest the taking of biometric data and creates a considerable disincentive to voicing opposition.

For consent to be given truly, the individual must have an alternative method available to them so they feel they can refuse the procedure without being disproportionately penalized. Civil society organizations could play an important role in helping to remedy this power imbalance.

</details>

<details class="subsection" open markdown="1">
<summary>Security risks</summary>

Digital ID systems provide many important security features, but they increase other security risks, like the risk of data leakage, data corruption, or data use/misuse by unauthorized actors. Digital ID systems can involve very detailed data about the behaviors and movements of vulnerable individuals, for example, their financial histories and their attendance at schools, health clinics, and religious establishments. This information could be used against them, if in the hands of other actors (corrupt governments, marketers, criminals).

The loss, theft, or misuse of biometric data are some of the [greatest risks](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf) for organizations deploying these technologies. By collecting and storing their biometric data in centralized databases, aid organizations could be putting their beneficiaries at serious risk, particularly if their beneficiaries are people fleeing persecution or conflict. In general, because digital IDs rely on the Internet or other open communications networks, there are multiple opportunities for cyberattacks and security breaches. The Engine Room also cites anecdotal accounts of humanitarian workers losing laptops, USB keys, and other digital files containing beneficiary data. See also the [Data Protection resource](/technologies/data-protection/).

</details>

<details class="subsection" open markdown="1">
<summary>Data Reuse and Misuse</summary>

Because biometrics are unique and immutable, once biometric data are out in the world, people are no longer the only owners of their identifiers. The Engine Room [describes](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf) this as the “non-revocability” of biometrics. This means that biometrics could be used for other purposes than those originally intended. For instance, governments could require humanitarian actors to give them access to biometric databases for political purposes, or foreign countries could obtain biometric data for intelligence purposes. People cannot easily change their biometrics as they would a driver’s license or even their name: for instance, with facial recognition, they would need to undergo plastic surgery in order to remove their biometric data.

There is also the risk that biometrics will be put to use in future technologies that may be more intrusive or harmful than current usages. [The Engine Room](https://www.theengineroom.org/wp-content/uploads/2018/05/Oxfam-Report-May2018.pdf) notes that governments hosting large refugee populations, such as Lebanon, have claimed a right to access UNHCR’s biometric database, and that donor States have supported UNHCR’s use of biometrics out of their own interest in the biometric data for the so-called “war on terror.”

For more on the potential reuse of biometric data for surveillance purposes, see also “[Aiding surveillance](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2326229): An exploration of how development and humanitarian aid initiatives are enabling surveillance in developing countries,” I&N Working Paper (2014).

</details>

<details class="subsection" open markdown="1">
<summary>Malfunctions and inaccuracies</summary>

Because they are so technical and rely on multiple steps and mechanisms, digital ID systems can experience many errors. Biometrics can return false matches, linking someone to the incorrect identity, or false negatives, failing to link someone to their actual identity. Technology does not always function as it does in the laboratory setting when it is deployed within real communities. Furthermore, some populations are at the receiving end of more errors than others: for instance, as has been widely proven, [people of color](https://www.wired.com/story/best-algorithms-struggle-recognize-black-faces-equally/) are more often incorrectly identified by facial recognition technology.

Some technologies are more error-prone than others, for example, soft biometrics which measure elements like a person’s gait are less mature and accurate technologies than iris scans. Even fingerprints, though relatively mature and widely used, still have a high error rate. The performance of some biometrics can also diminish over time: aging can change a person’s facial features and even their irises in a way that can impede biometric authentication. Digital IDs can also suffer from connectivity issues: lack of reliable infrastructure can reduce the system’s functioning in a particular geographic area for a significant period of time. To mitigate this, it is important that digital ID systems be designed to support both offline and online transactions.

When it comes to providing life-saving aid services, even a small mistake or malfunction during a single step in the process can cause severe harm. Unlike manual processes where humans are involved and can intervene in the case of error, automated processes bring the possibility that no one will notice a seemingly small technicality until it is [too late](https://www.theguardian.com/technology/2019/oct/16/glitch-india-biometric-welfare-system-starvation).

</details>

<details class="subsection" open markdown="1">
<summary>Exclusionary potential</summary>

Biometrics may exclude individuals for several reasons, according to [The Engine Room](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf): individuals may be reluctant to provide samples because of cultural, gender or power imbalances; samples can be harder to acquire from persons with darker skin or disabilities; and fingerprinting can be difficult to do correctly when fingerprints are less pronounced due to [manual and rural labor](https://wiser.wits.ac.za/sites/default/files/Breckenridge%20-%202005%20-%20The%20Biometric%20State%20The%20promise%20and%20peril%20of%20digi.pdf). All of these may inhibit individuals’ provision of biometric data and thus exclude them from assistance.

The kinds of errors mentioned in the section above are more frequent with respect to minority populations who tend to be underrepresented in [training data sets](https://www.forbes.com/sites/cognitiveworld/2020/02/07/biased-algorithms/), for example, people of color, and persons with disabilities.

Lack of access to technology or lower levels of technology literacy can compound exclusion: for example, lack of access to smartphones or lack of cellphone data or coverage may increase exclusion in the case of smartphone-reliant ID systems. As mentioned, manual laborers typically have worn fingerprints which can be difficult when using biometric readers; similarly, the elderly may experience match failure due to changes in their facial characteristics like hair loss or other signs of aging or illness — all increasing risk of exclusion.

The [World Bank ID4D program](https://id4d.worldbank.org/guide/understand-status-quo) explains that they often note differential rates in coverage for the following groups and their intersections: women and girls; orphans and vulnerable children; poor people; rural dwellers; ethnolinguistic minorities; migrants and refugees; stateless populations or populations at risk of statelessness; older people; persons with disabilities; non-nationals. It bears emphasizing that these groups tend to be the most vulnerable populations in society — precisely those that biometric technology and digital IDs aim to include and empower. When considering which kind of ID or biometric technology to deploy, it is critical to assess all of these types of potential errors in relation to the population, and in particular how to mitigate against the exclusion of certain groups.

</details>

<details class="subsection" open markdown="1">
<summary>Insufficient regulation</summary>

Isabelle Moeller, Chief Executive of the Biometrics Institute, has [observed](https://www.internationalairportreview.com/news/83585/biometrics-institute-ethical-principles/) that technology is moving so fast that laws and regulations struggle to keep up, leaving biometrics businesses facing the dilemma of whether they should do something just because they can.

Digital identification technologies exist in a continually evolving regulatory environment, which presents challenges to providers and beneficiaries alike. There are many efforts to create international standards for biometrics and digital IDs — for example, by the International Organization for Standardization (ISO) and the International Electrotechnical Commission (IEC). But beyond the GDPR, there is not yet sufficient international regulation to enforce these standards in many of the countries where they are being implemented.

</details>

<details class="subsection" open markdown="1">
<summary>Privatization of ID and Vendor Lock-In</summary>

The technology behind digital identities and biometrics is almost always provided by private-sector actors, often in partnership with governments and international organizations and institutions. The major role played by the private sector in the creation and maintenance of digital IDs can put both the beneficiaries and aid organizations and governments at risk of vendor lock-in: if the cost of switching to a new service provider is too expensive or onerous, the organization/actor may be forced to stay with their original supplier. Overreliance on a private-sector supplier can also bring security risks (for instance, when the original supplier’s technology is insecure) and can pose challenges to partnering with other services and providers when the technology is not interoperable. For these reasons, it is important for technology to be interoperable and to be designed with open standards.

**IBM’s facial recognition ban.** In June of 2020, IBM decided to withdraw its facial-recognition technology from use by law enforcement in the U.S. These one-off decisions by private actors should not replace legal judgments and regulations. Debbie Reynolds, data privacy officer for Women in Identity, believes that facial recognition will not soon disappear, and so, considering the many flaws in the technology today, companies should focus on further improving the technology rather than on banning it. International regulation and enforcement are necessary first and foremost, as this will provide private actors with guidelines and incentives to design responsible, rights respecting technology over the long term.

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="questions">Questions</h2></summary>

*If you are considering using digital ID tools as part of your programming, ask yourself these questions to understand the possible implications for your work and for your community and partners.*

1. Has the beneficiary given their informed consent? How were you able to check their understanding? Was consent coerced in any way, perhaps due to a power dynamic or lack of alternative options?

2. How does the community feel about the technology? Does the technology fit with cultural norms and uphold human dignity?

3. How affordable is the technology for all stakeholders, including the data subjects?

4. How mature is the technology? How long has the technology been in use, where, and with what results? How well is it understood by all stakeholders?

5. Is the technology accredited? When and by whom? Is the technology based on widely accepted standards? Are these standards open?

6. How interoperable is the technology with the other technologies in the identity ecosystem?

7. How well does the technology perform? How long does it take to collect the data, to validate identity, etc? What is the error rate?

8. How resilient is the digital system? Can it operate without internet access or without reliable internet access?

9. How easy is the technology to scale and use with larger or other populations?

10. How secure and accurate is the technology? Have all security risks been addressed? What methods do you have in terms of backup (for example, a paper trail for electronic voting)?

11. Is the collection of biometric data proportional in regards to the task at hand? Are you collecting the minimal amount of data necessary to achieve your goal?

12. Where are all data being stored? What other parties might have access to this information? How are the data protected?

13. Are any of the people who would receive biometric or digital IDs part of a vulnerable group? If digitally recording their identity could put them at risk, how could you mitigate against this? (for instance, avoiding a centralized database, minimizing the amount of data collected, taking cybersecurity precautions, etc.)

14. What power does the beneficiary have over their data? Can they transfer their data elsewhere? Can they request that their data be erased, and can the data in fact be erased?

15. If you are using digital IDs or biometrics to automate the fulfillment of fundamental rights or the delivery of critical services, is there sufficient human oversight?

16. Who is a technological error most likely to exclude or harm? How will you address this potential harm or exclusion?

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="casestudies">Case studies</h2></summary>

<details class="subsection" open markdown="1">
<summary>Aadhaar, India, the world’s largest national biometric system</summary>

Aadhaar is India’s national biometric ID program, and the largest in the world. It is an essential case study for understanding the potential benefits and risks of such a system. Aadhaar is controversial. Many have attributed [hunger-related deaths](https://thewire.in/rights/of-42-hunger-related-deaths-since-2017-25-linked-to-aadhaar-issues) to failures in the Aadhaar system, which does not have sufficient human oversight to intervene when the technology malfunctions and prevents individuals from accessing their benefits. However, in 2018, the [Indian Supreme Court](https://time.com/5409604/india-aadhaar-supreme-court/) upheld the legality of the system, ruling that it does not violate Indians’ right to privacy and could therefore remain in operation, reasoning that the dignity it gives the marginalized outweighs privacy concerns. While there are substantial risks, there are also significant opportunities for digital IDs in India, including increasing inclusivity and accessibility for otherwise unregistered individuals, to be able to access social services and participate in society.

</details>

<details class="subsection" open markdown="1">
<summary>WFP Iris Scan Technology in Zaatari Refugee Camp</summary>

In 2016, the World Food Program [introduced](https://www.wfp.org/news/wfp-introduces-innovative-iris-scan-technology-provide-food-assistance-syrian-refu) biometric technology to the Zaatari Refugee camp in Jordan. The system relies on UNHCR biometric registration data of refugees and is powered by IrisGuard, the company that developed the iris scan platform, Jordan Ahli Bank, and Middle East Payment Services. Once a shopper’s iris is scanned, the system communicates with UNHCR’s registration database to confirm identity, checks the account balance with the bank and payment service, and confirms the purchase, all within seconds. As of 2019, the program, which relies in part on [blockchain technology](https://www.technologyreview.com/2018/04/12/143410/inside-the-jordan-refugee-camp-that-runs-on-blockchain/), was supporting [more than 100,000 refugees](https://www.euronews.com/2019/04/12/refugees-in-jordan-are-buying-groceries-with-eye-scans).

</details>

<details class="subsection" open markdown="1">
<summary>Kenya’s Huduma Namba</summary>

In January 2020, the New York Times [reported](https://www.nytimes.com/2020/01/28/world/africa/kenya-biometric-id.html) that Kenya’s digital IDs may exclude millions of minorities. In February, the Kenyan ID Huduma Namba was [suspended](https://www.biometricupdate.com/202002/biometrics-developments-and-digital-id-across-africa-this-week-huduma-namba-halted-tanzania-sim-shutdown-and-a-sea-of-opinions) by a High Court ruling, halting the $60 million scheme until adequate data protection policies were implemented. The court found the National Integrated Identification Management System (NIIMS) constitutional, but said current laws were insufficient to guarantee data protection. The government had passed its first data protection legislation in late November 2019, months after biometric capture began, and the protection measures had yet to be implemented. The case was brought by civil rights groups including the Nubian Rights Forum and the Kenya National Commission on Human Rights, citing data protection and privacy issues, the way legislation was handled in parliament without public participation, and the ethnically divisive effects of the scheme, particularly in border areas.

</details>

<details class="subsection" open markdown="1">
<summary>Biometrics for child vaccination</summary>

As explored in [The New Humanitarian, 2019](https://www.thenewhumanitarian.org/news-feature/2019/07/18/betting-biometrics-boost-child-vaccination-rates): a trial project is betting that biometric identification is the best way to boost vaccination rates by linking children with their medical records. Thousands of children between the ages of one and five are due to be fingerprinted in Bangladesh and Tanzania in the largest biometric scheme of its kind attempted, announced by the vaccine agency Gavi. Although the scheme includes data protection safeguards, it is emerging during a widening debate on data protection, technology ethics, and the risks and benefits of biometric ID in development and humanitarian aid.

</details>

<details class="subsection" open markdown="1">
<summary>Financial Action Task Force Case Studies</summary>

See also the case studies assembled by the Financial Action Task Force (FATF), the intergovernmental organization focused on combating terrorist financing. They released a [comprehensive resource](https://www.fatf-gafi.org/media/fatf/documents/recommendations/pdfs/Guidance-on-Digital-Identity.pdf) on Digital Identity in 2020, which includes brief [case studies](https://www.fatf-gafi.org/media/fatf/documents/recommendations/pdfs/Guidance-on-Digital-Identity-Appendice-B.pdf).

</details>

<details class="subsection" open markdown="1">
<summary>Digital Identity in the Migration and Refugee Context</summary>

[Digital Identity in the Migration and Refugee Context](https://datasociety.net/library/digital-identity-in-the-migration-refugee-context/): for migrants and refugees in Italy, identity data collection processes can exacerbate existing biases, discrimination, or power imbalances. One key challenge is obtaining meaningful consent. Often, biometric data are collected as soon as migrants and refugees arrive in a new country, at a moment when they may be vulnerable and overwhelmed. Language barriers exacerbate the issue, making it difficult to provide adequate context around the rights to privacy. Identity data are collected inconsistently by different organizations, all of whose data protection and privacy practices vary widely.

</details>

<details class="subsection" open markdown="1">
<summary>Using Digital IDs in Ukraine</summary>

In 2019, USAID in partnership with the Ministry of Digital Transformation of Ukraine helped to launch the Diia app which allows citizens to access digital forms of identification that, since August of 2021, hold the same legal value as physical forms of identification ([Atlantic Council](https://www.atlanticcouncil.org/blogs/ukrainealert/ukraines-diia-platform-sets-the-global-gold-standard-for-e-government/)). Diia has about 18 million total users in Ukraine and is the most frequently used app in the country. Support for the app is crucial for Ukraine’s digital development and has become increasingly important as the war has forced many to flee and caused damage to government buildings and existing infrastructure. The app allows users to store digital passports along with 14 other digital documents and access 25 public services all online.

</details>

[Back to top](#top)

</details>

<details class="section" markdown="1">
<summary><h2 id="references">References</h2></summary>

*Find below the works cited in this resource.*

This primer draws from the work of The Engine Room, and the resource they produced in collaboration with Oxfam on [Biometrics in the Humanitarian Sector](https://www.theengineroom.org/wp-content/uploads/2018/03/Engine-Room-Oxfam-Biometrics-Review.pdf), published in March 2018.

- ACE Electoral Knowledge Project. (2006). [Kazakhstan: Voter registration case study](http://aceproject.org/ero-en/regions/asia/KZ/kazakhstan-voter-registration-case-study.pdf/view).
- Biometrics Institute. (2019). [Ethical Principles for Biometrics](https://www.biometricsinstitute.org/wp-content/uploads/Biometrics-Institute-Ethical-Principles-Final_1019.pdf).
- Grassi, Paul A. et al. (2017). [NIST Special Publication 800-63B Digital Identity Guidelines](https://pages.nist.gov/800-63-3/sp800-63b.html). NIST.
- Hosein, Gus & Carly Nyst. (2013). [Aiding Surveillance](https://privacyinternational.org/sites/default/files/2017-12/Aiding%20Surveillance.pdf). Privacy International.
- ICTWorks, (2018). [Principles on Identification for Sustainable Development](https://www.ictworks.org/wp-content/uploads/2018/01/IdentificationPrinciples.pdf).
- Institute for Democracy and Electoral Assistance (IDEA), (2017). [Introducing Biometric Technology in Elections](https://www.idea.int/sites/default/files/publications/introducing-biometric-technology-in-elections-reissue.pdf).
- Kassen, Maxat. (2020). [Politicization of e-voting rejection: reflections from Kazakhstan](https://www.researchgate.net/publication/341175869_Politicization_of_e-voting_rejection_reflections_from_Kazakhstan). Transforming Government: People, Process, and Policy 14(2).
- Pascu, Luana. (2020). [How biometric transparency and regulation could secure privacy, prevent exclusion in digital identity](https://www.biometricupdate.com/202006/how-biometric-transparency-and-regulation-could-secure-privacy-prevent-exclusion-in-digital-identity). Biometric Update.
- The Financial Action Task Force (FATF), (2020). [Guidance on Digital Identity](https://www.fatf-gafi.org/media/fatf/documents/recommendations/pdfs/Guidance-on-Digital-Identity.pdf).
- The World Bank, (2018). [Technology Landscape for Digital Identification](http://documents1.worldbank.org/curated/en/199411519691370495/Technology-Landscape-for-Digital-Identification.pdf).
- The World Bank, (2018). [The Catalog of Technical Standards for Digital Identification Systems](https://id4d.worldbank.org/technical-standards).
- The World Bank, (2018). [The Role of Digital Identification for Healthcare: The Emerging Use Cases](http://documents1.worldbank.org/curated/en/595741519657604541/The-Role-of-Digital-Identification-for-Healthcare-The-Emerging-Use-Cases.pdf).
- USAID, (2020). [Digital Strategy 2020-2024](https://www.usaid.gov/sites/default/files/documents/15396/USAID_Digital_Strategy.pdf).
- USAID, (2017). [Identity in A Digital Age: Infrastructure For Inclusive Development](https://www.usaid.gov/digital-development/digital-id).
- World Bank. (2019). [Global ID Coverage, Barriers, and Use by the Numbers: Insights from the ID4D-Findex Survey](https://openknowledge.worldbank.org/handle/10986/33430).
- World Bank. (2019). [ID4D Practitioner’s Guide](https://id4d.worldbank.org/guide/about-guide).
- Xaver, Franz. (2018). [From Understanding to Implementation – A focus on Trust Services](https://ec.europa.eu/futurium/en/blog/understanding-implementation-focus-trust-services). European Commission eIDAS Observatory.

[Back to top](#top)

</details>
