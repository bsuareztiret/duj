
import type { Design } from "./designTypes";

export const designs: Design[] = [
  {
    slug: "drum",
    name: "DRUM",
    image: "/images/designs/drum/drum_tot_2000.png",
    description:
      "A passive percussion and drone module DIY kit in Eurorack format.",

    blocks: [
      // Main image
      {
        type: "image",
        src: "/images/designs/drum/drum_tot.png",
        alt: "DRUM Eurorack percussion and drone module",
      },

      // Introduction
      {
        type: "text",
        paragraphs: [
          "It features two velocity-sensitive interfaces on 26HP: one is a membrane, the other a rimshot.",

          "An interesting way to add organic transients to your compositions, freeing you from the constraints of a step sequencer.",

          "Through the use of piezos, the module can serve three purposes: triggering, being a sound source, or being an envelope source.",

          "Combined with a trigger module (Vaski Trigger — peak-and-hold modules — Bastl Kong), it becomes a controller that responds very well to velocity, whether using the membrane or the rimshot.",

          "It can also be connected directly to electronic drum kit sound modules (Roland, Alesis, Millenium, Yamaha…).",
        ],
      },

      // Membrane explanation
      {
        type: "text",
        paragraphs: [
          "The membrane, used as an audio source fed into the input of a resonator or DSP, allows for the production of strange percussive sounds, or even drones if rubbed continuously.",

          "Four screws also allow for sound and rebound variations by adjusting the skin tension.",

          "Finally, when connected to an envelope follower, the membrane can become a source of modulation and drones that are sensitive to spatialization relative to the sensor.",
        ],
      },

      {
        type: "text",
        paragraphs: ["You should not expect the membrane to have the same rebound as a classic or electronic drum head. It stays softer than that. It rebounds enough that you can play with sticks, but it has a really good feel when used with hands: you can strike it, rub it, push and pull."],
      },

      // 3D printed materials
      {
        type: "list",
        title: "3D printed materials",
        items: [
          "PETG for all the rigid parts",
          "TPU for the rim trigger",
          "Foamy TPU for the dampening and the trigger cone",
          "Conductive TPU for the shielding cup",
          "PEBA for the membrane",
        ],
      },

      // Tools
      {
        type: "list",
        title: "Tools needed but not provided",
        items: [
          "2.5 mm Allen (hex) key",
          "T6 key",
          "Soldering iron",
          "Tin wire",
          "Helping hands",
          "Nippers",
          "Needle-nose pliers",
          "CA glue",
          "Lighter",
        ],
      },

      // Detail image
      {
        type: "image",
        src: "/images/designs/drum/detail_drum.png",
        alt: "Detailed view of the DRUM module",
      },

      // Provided parts
      {
        type: "list",
        title: "Provided parts for the different sub-assemblies",
        groups: [
          {
            title: "Trigger cone assembly",
            items: [
              "Foamy TPU cone",
              "Conductive TPU cup for shielding",
              "3 leads",
              "Piezo diaphragm",
              "PETG piezo support",
              "1 × M2 screw",
              "2 × M2 nuts",
              "2 × M2 washers",
              "Foamy TPU decoupler",
              "TS jack",
              "3 × 1.5 mm diameter shrink tubing",
              "1 × 2 mm diameter shrink tubing",
            ],
          },
          {
            title: "Main body assembly",
            items: [
              "PEBA membrane",
              "PETG main body",
              "Tying wire",
              "4 × M3 screws",
            ],
          },
          {
            title: "Rim trigger assembly",
            items: [
              "1 × PETG part for the bottom of the piezo holder",
              "1 × PETG part for the top of the piezo holder",
              "1 × PETG part for the rim trigger",
              "1 × TPU part for the rim trigger",
              "2 × M3 screws",
              "4 × M2 screws",
              "4 × M2 nuts",
              "4 × M2 washers",
              "2 × plain M3 nuts",
              "2 × locking M3 nuts",
              "2 leads",
              "2 × foamy TPU dampers",
              "2 × short foamy TPU dampers",
              "1 × TS jack",
              "1 × small piezo sensor",
              "4 × 1.5 mm diameter shrink tubing",
            ],
          },
        ],
      },

      {
        type: "youtube",
        videoId: "Vi4wZptMxck",
      },

      {
        type: "youtube",
        videoId: "Szd1AY6lmvs",
      },

      {
        type: "youtube",
        videoId: "cBrOnSzd6U4",
      },
      // Zoomable patch image
      {
        type: "image",
        src: "/images/designs/drum/patch-V3.jpg",
        alt: "Patch used for the second DRUM demonstration",
        caption: "Patch used for the second demo",
        zoom: true,
      },

      // Prices
      {
        type: "highlight",
        text: "DRUM kit with rim trigger: 87€. Shipping costume not included.",
      },

      {
        type: "highlight",
        text: "DRUM kit without rim trigger: 68€. Shipping costume not included.",
      },

      {
        type: "text",
        paragraphs: [
          "Since I have no idea how much interest this project will spark, there’s no shop for now. Feel free to reach out if you have any questions or would like to order a kit.",

          "I also intend to make the 3D files available online. It is quite an involved print due to the variety of materials.",
        ],
      },

      {
        type: "link",
        label: "DED.designs@pm.me",
        url: "mailto:DED.designs@pm.me",
      },
    ],
  },
  {
    slug: "stand",
    name: "TEETH",
    image: "/images/designs/stand/render_2000.png",
    description:
      "A modular stand for standalone sound modules and synthesizers.",

    blocks: [
      {
        type: "image",
        src: "/images/designs/stand/render.png",
        alt: "Teeth modular stand",
      },

      {
        type: "text",
        paragraphs: [
          "Teeth is a modular stand intended to be a good fit for virtually any standalone sound module or synth.",

          "It exists in two sizes: Teeth and Miniteeth.",

          "You can choose the tilt angle for optimal ergonomics.",

          "It is collapsible for gigging musicians.",
        ],
      },

      {
        type: "highlight",
        text: "Teeth is suitable for 6U racks and big standalone instruments.",
      },

      {
        type: "text",
        paragraphs: [
          "It is available on Cults3D as 3D-printable files.",
        ],
      },

      {
        type: "image",
        src: "/images/designs/stand/20251109_155442.png",
        alt: "Miniteeth stand",
        caption: "",
      },

      {
        type: "text",
        paragraphs: [
          "The smaller one (MINITEETH) is suitable for smaller standalones, Eurorack skiffs and 3–4U racks.",
        ],
      },

    ],
  },
];
