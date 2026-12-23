window.DEFAULT_PIA_CONFIG = {
  "version": 1,
  "title": "Brogeda Merci",
  "pins": [
    {
      "id": "pin-varco-nord",
      "title": "Varchi Nord",
      "category": "Varco/Pesa",
      "color": "#b45309",
      "description": "Accesso nord del piazzale.",
      "panoId": "",
      "position": [
        -20.0,
        1.0,
        -110.0
      ]
    },
    {
      "id": "pin-stalli-sud",
      "title": "Stalli Sud",
      "category": "Parcheggio TIR/ADR",
      "color": "#1d4ed8",
      "description": "Area di sosta a sud della rampa.",
      "panoId": "",
      "position": [
        25.0,
        1.0,
        145.0
      ]
    }
  ],
  "flows": [
    {
      "id": "flow-approccio-nord",
      "name": "Approccio Varco Nord",
      "kind": "Transito",
      "color": "#e0a100",
      "width": 1.4,
      "points": [
        [
          -13.0,
          0,
          -182.0
        ],
        [
          -11.0,
          0,
          -162.0
        ],
        [
          -11.5,
          0,
          -146.0
        ],
        [
          -15.0,
          0,
          -134.0
        ],
        [
          -20.0,
          0,
          -121.0
        ],
        [
          -23.5,
          0,
          -108.0
        ]
      ]
    },
    {
      "id": "flow-libero-ovest",
      "name": "Transito libero ovest",
      "kind": "Uscita",
      "color": "#1f8a4c",
      "width": 1.4,
      "points": [
        [
          -23.5,
          0,
          -108.0
        ],
        [
          -26.5,
          0,
          -96.0
        ],
        [
          -29.5,
          0,
          -80.0
        ],
        [
          -26.5,
          0,
          -60.0
        ],
        [
          -15.0,
          0,
          -35.0
        ],
        [
          -1.0,
          0,
          -10.0
        ],
        [
          13.0,
          0,
          16.0
        ],
        [
          27.0,
          0,
          42.0
        ],
        [
          41.0,
          0,
          68.0
        ],
        [
          55.0,
          0,
          95.0
        ]
      ]
    },
    {
      "id": "flow-rampa-controllo",
      "name": "Controllo rampa",
      "kind": "Controllo Rampa",
      "color": "#c2410c",
      "width": 1.4,
      "points": [
        [
          -23.5,
          0,
          -108.0
        ],
        [
          -26.5,
          0,
          -96.0
        ],
        [
          -27.0,
          0,
          -78.0
        ],
        [
          -17.5,
          0,
          -60.0
        ],
        [
          -9.5,
          0,
          -45.0
        ],
        [
          3.0,
          0,
          -22.0
        ],
        [
          15.0,
          0,
          0.0
        ],
        [
          26.0,
          0,
          20.0
        ],
        [
          28.0,
          0,
          38.0
        ],
        [
          41.0,
          0,
          68.0
        ],
        [
          55.0,
          0,
          95.0
        ]
      ]
    },
    {
      "id": "flow-stalli-attesa",
      "name": "Attesa / Pesa",
      "kind": "Pesa",
      "color": "#2f6fed",
      "width": 1.4,
      "points": [
        [
          -23.5,
          0,
          -108.0
        ],
        [
          -26.5,
          0,
          -96.0
        ],
        [
          -31.5,
          0,
          -78.0
        ],
        [
          -31.5,
          0,
          -56.0
        ],
        [
          -19.5,
          0,
          -32.0
        ],
        [
          -5.5,
          0,
          -6.0
        ],
        [
          8.5,
          0,
          20.0
        ],
        [
          21.5,
          0,
          46.0
        ],
        [
          30.0,
          0,
          68.0
        ],
        [
          33.0,
          0,
          92.0
        ]
      ]
    },
    {
      "id": "flow-adr",
      "name": "Parcheggio ADR",
      "kind": "ADR",
      "color": "#7c3aed",
      "width": 1.4,
      "points": [
        [
          -23.5,
          0,
          -108.0
        ],
        [
          -26.5,
          0,
          -96.0
        ],
        [
          -31.5,
          0,
          -78.0
        ],
        [
          -31.5,
          0,
          -56.0
        ],
        [
          -19.5,
          0,
          -32.0
        ],
        [
          -5.5,
          0,
          -6.0
        ],
        [
          8.5,
          0,
          20.0
        ],
        [
          22.0,
          0,
          70.0
        ],
        [
          25.0,
          0,
          140.0
        ]
      ]
    }
  ],
  "gates": [
    {
      "id": "gate-nord-1",
      "name": "Varco Nord 1",
      "heading": -15,
      "barrierWidth": 4.2,
      "position": [
        -23.5,
        0,
        -108.0
      ],
      "approachFlowId": "flow-approccio-nord",
      "freeFlowId": "flow-libero-ovest",
      "rampFlowId": "flow-rampa-controllo",
      "waitFlowId": "flow-stalli-attesa",
      "adrFlowId": "flow-adr"
    }
  ],
  "pmvs": [
    {
      "id": "pmv-nord-1",
      "label": "PMV Varco Nord",
      "heading": -15,
      "position": [
        -19.5,
        0,
        -122.0
      ],
      "gateId": "gate-nord-1",
      "idleText": "DOGANA · AVANZARE PIANO"
    }
  ],
  "zones": [
    {
      "id": "zone-attesa",
      "label": "Area attesa",
      "color": "#2f6fed",
      "points": [
        [
          18.0,
          0.3,
          70.0
        ],
        [
          48.0,
          0.3,
          70.0
        ],
        [
          48.0,
          0.3,
          110.0
        ],
        [
          18.0,
          0.3,
          110.0
        ]
      ]
    }
  ],
  "views": [
    {
      "id": "generale",
      "name": "Vista Generale Piazzale",
      "position": [
        160.0,
        210.0,
        230.0
      ],
      "target": [
        0.0,
        0.0,
        0.0
      ]
    },
    {
      "id": "rampa",
      "name": "Rampa di Controllo",
      "position": [
        28.0,
        38.0,
        48.0
      ],
      "target": [
        0.0,
        2.0,
        0.0
      ]
    },
    {
      "id": "varchi-nord",
      "name": "Varchi Nord",
      "position": [
        -10.0,
        70.0,
        -40.0
      ],
      "target": [
        -16.0,
        2.0,
        -120.0
      ]
    },
    {
      "id": "stalli-sud",
      "name": "Area Stalli Sud",
      "position": [
        55.0,
        75.0,
        95.0
      ],
      "target": [
        28.0,
        2.0,
        150.0
      ]
    },
    {
      "id": "varco-sim",
      "name": "Varco simulazione",
      "position": [
        -8.0,
        55.0,
        40.0
      ],
      "target": [
        -25.0,
        1.0,
        -90.0
      ]
    }
  ]
};
