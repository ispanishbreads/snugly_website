/* =========================================================
   animalproduct.js: ONE file for every animal product
   Open a product with:  animalproduct.html?id=frog
   To add or edit an animal, change the PRODUCTS list below.
   Needs shared.js loaded first.
   ========================================================= */
(() => {
  /* ---------- A. THE ANIMALS ---------- */
  const PRODUCTS = {
  "woollylamb": {
    "name": "Woolly Lamb",
    "price": 1200,
    "tint": "#CDB8FF",
    "vars": {
      "--glow": "#CDB8FF"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/woollylamb.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/lamb/lamb1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/lamb/lamb2.png"
      }
    ],
    "about": {
      "spoken": "(WUUL-ee LAM)",
      "meaning": "A fluffy, cloud-soft lamb who's best at cozy cuddles and sleepy afternoons.",
      "origin": "<em>Woolly</em> means covered in soft, curly fleece, which is exactly what this little one is wearing. A <em>lamb</em> is a young sheep, and in nursery rhymes it's the one that follows you everywhere."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "daffodilbear",
      "black_creampuppy",
      "seagull",
      "frog"
    ]
  },
  "smudgepuppy": {
    "name": "Andy Smudge Puppy",
    "price": 950,
    "tint": "#F2C46B",
    "vars": {
      "--glow": "#ebe481"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/goldenpuppy.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/puppy/puppy1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/puppy/puppy2.png"
      }
    ],
    "about": {
      "spoken": "(AN-dee SMUJ PUP-ee)",
      "meaning": "A golden, playful pup who is always ready for a hug. Perfect for bedtime stories.",
      "origin": "<em>Andy</em> is a friendly short form of Andrew, an old name meaning &ldquo;brave.&rdquo; A <em>smudge</em> is a soft little mark left behind by a touch, which is just what this pup leaves on your heart."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "scottiedog",
      "black_creampuppy",
      "spacedog",
      "sheepdog"
    ]
  },
  "scottiedog": {
    "name": "Munro Scottie Dog",
    "price": 950,
    "tint": "#E58A9A",
    "vars": {
      "--glow": "#fcdcdc"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/munroscottiedog.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/scottiedog/scottiedog1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/scottiedog/scottiedog2.png"
      }
    ],
    "about": {
      "spoken": "(MUN-roh SKOT-ee DOG)",
      "meaning": "A sturdy little pup with a proud beard, a serious walk and a soft, squishy heart. Loyal, a bit stubborn, and always ready for a snuggle.",
      "origin": "<em>Munro</em> is a Scottish name, and also what Scots call their tallest hills, which is a lot of mountain for one small dog. <em>Scottie</em> is short for Scottish terrier, the bearded breed famous for marching along like it owns the road."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "smudgepuppy",
      "black_creampuppy",
      "spacedog",
      "sheepdog"
    ]
  },
  "penguin": {
    "name": "Peanut Penguin",
    "price": 1200,
    "tint": "#9ED8F2",
    "vars": {
      "--glow": "#9ED8F2"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/penguin.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/penguin/penguin1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/penguin/penguin2.png"
      }
    ],
    "about": {
      "spoken": "(PEE-nut PENG-gwin)",
      "meaning": "A waddly little penguin with a toasty-soft tummy, always ready to snuggle in from the cold.",
      "origin": "<em>Peanut</em> joins <em>pea</em> and <em>nut</em>, because it grows in a pod like a pea. <em>Penguin</em> is thought to have first been used for a different seabird before it was given to the black-and-white birds of the south."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "kelipelican",
      "seagull",
      "bunny",
      "scottiedog"
    ]
  },
  "leolabear": {
    "name": "Leola Bear",
    "price": 1500,
    "tint": "#E8B07A",
    "vars": {
      "--glow": "#E8B07A"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/leolabear.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/leolabear/leolabear1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/leolabear/leolabear2.png"
      }
    ],
    "about": {
      "spoken": "(lee-OH-luh BAIR)",
      "meaning": "A gentle, warm-hearted bear with a soft, fluffy coat. Leola is perfect for those who love a good cuddle.",
      "origin": "<em>Leola</em> is a name often linked to the Latin <em>leo</em>, meaning lion. <em>Bear</em> comes from the Old English <em>bera</em>, meaning <q>the brown one</q>."
    },
    "facts": [
      "Medium · 25 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Medium · 25 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "bartholomewbear",
      "daffodilbear",
      "spacedog",
      "sheepdog"
    ]
  },
  "kelipelican": {
    "name": "Keli Pelican",
    "price": 1000,
    "tint": "#FFB87A",
    "vars": {
      "--glow": "#FFB87A"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/kelipelican.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/kelipelican/kelipelican1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/kelipelican/kelipelican2.png"
      }
    ],
    "about": {
      "spoken": "(KEL-ee PEL-ih-kun)",
      "meaning": "A gentle, big-billed beach buddy who loves a good snuggle.",
      "origin": "<em>Keli</em> is a short, sunny name for a bird who spends his days by the shore. <em>Pelican</em> comes from an old Greek word that likely referred to the axe-like shape of that big bill."
    },
    "facts": [
      "Medium · 25 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Medium · 25 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "seagull",
      "penguin",
      "woollylamb",
      "daffodilbear"
    ]
  },
  "jackcat": {
    "name": "Jack Cat",
    "price": 1500,
    "tint": "#7ED6B5",
    "vars": {
      "--glow": "#5FCBA4"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/jackcat.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/jackcat/cat1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/jackcat/cat2.png"
      }
    ],
    "about": {
      "spoken": "(JAK KAT)",
      "meaning": "Sleek, silky black fur and bright, curious eyes. A cozy night-time companion who's always ready to curl up beside you.",
      "origin": "<em>Jack</em> began as a pet form of John and has been the name of quick, clever fellows ever since. Perfect for a cat who slips in at bedtime and is somehow already on your pillow."
    },
    "facts": [
      "Medium · 25 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Medium · 25 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "kelipelican",
      "woollylamb",
      "daffodilbear",
      "black_creampuppy"
    ]
  },
  "frog": {
    "name": "Ricky Rain Frog",
    "price": 800,
    "tint": "#B6E36B",
    "vars": {
      "--glow": "#B6E36B"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/rickyrainfrog.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/frog/frog1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/frog/frog2.png"
      }
    ],
    "about": {
      "spoken": "(RIK-ee RAYN FROG)",
      "meaning": "A cheerful rain frog with bright eyes and a playful personality. Ricky is perfect for those who love a good adventure.",
      "origin": "<em>Ricky</em> is a bouncy, friendly name for a bouncy, friendly frog. A <em>rain frog</em> is one who comes out to sing when the clouds clear, so he's always ready to turn a gray day into a good one."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "leolabear",
      "spacedog",
      "sheepdog",
      "penguin"
    ]
  },
  "daffodilbear": {
    "name": "Bartholomew Bear Daffodil",
    "price": 1000,
    "tint": "#F2D04B",
    "vars": {
      "--glow": "#F7CF2E",
      "--bg-1": "#B7CBEF",
      "--bg-2": "#EEF3FC",
      "--blob-1": "#D6E4FA",
      "--blob-2": "#8FB1EA",
      "--blob-3": "#EAF1FF",
      "--blob-4": "#A9C4F0"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/bartholomewbeardaffodil.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/daffodilbear/daffodil1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/daffodilbear/daffodil2.png"
      }
    ],
    "about": {
      "spoken": "(BAR-thol-uh-mew BAIR DAF-uh-dil)",
      "meaning": "A sunny, squishy bear with a super soft coat who brings a little spring into every cuddle. Made to be hugged.",
      "origin": "<em>Bartholomew</em> comes from an old name meaning &ldquo;son of Talmai,&rdquo; which is a lot of name for one small bear. <em>Daffodil</em> is the cheerful yellow flower that shows up first when spring arrives, just like his coat."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "bartholomewbear",
      "leolabear",
      "black_creampuppy",
      "seagull"
    ]
  },
  "black_creampuppy": {
    "name": "Bashful Black & Cream Puppy",
    "price": 950,
    "tint": "#A8E0C0",
    "vars": {
      "--glow": "#A8E0C0"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/bashfulblack&creampuppy.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/black&creampuppy/black&creampuppy1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/black&creampuppy/black&creampuppy2.png"
      }
    ],
    "about": {
      "spoken": "(BASH-ful BLAK and KREEM PUP-ee)",
      "meaning": "Soft cream fur, floppy black ears and a cheeky patch over one eye. This little pup is full of personality and ready for cuddles.",
      "origin": "<em>Bashful</em> means shy in the sweetest way, which suits a pup who peeks out from behind his floppy ears. The cheeky patch over one eye gives away that he's not shy for long."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "scottiedog",
      "smudgepuppy",
      "spacedog",
      "sheepdog"
    ]
  },
  "sheepdog": {
    "name": "Sachs Sheepdog",
    "price": 1000,
    "tint": "#E7C9A5",
    "vars": {
      "--glow": "#E7C9A5"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/sheepdog.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/sheepdog/sheepdog1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/sheepdog/sheepdog2.png"
      }
    ],
    "about": {
      "spoken": "(SA-ks SHEEP-dog)",
      "meaning": "A shaggy, loyal friend with a super soft coat and a heart of gold. Sachs is perfect for anyone who loves a warm, cozy cuddle.",
      "origin": "<em>Sachs</em> is a friendly short form of Andrew, an old name meaning <q>brave</q>. A <em>sheepdog</em> is a dog trained to herd and guard sheep."
    },
    "facts": [
      "Small · 15 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Small · 15 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "scottiedog",
      "smudgepuppy",
      "black_creampuppy",
      "spacedog"
    ]
  },
  "spacedog": {
    "name": "Space Dog",
    "price": 1520,
    "tint": "#B9A6FF",
    "vars": {
      "--glow": "#B9A6FF"
    },
    "photos": [
      {
        "label": "Front",
        "img": "animals/spacedog.png"
      },
      {
        "label": "Photo 2",
        "img": "animals/spacedog/spacedog1.png"
      },
      {
        "label": "Photo 3",
        "img": "animals/spacedog/spacedog2.png"
      }
    ],
    "about": {
      "spoken": "(SPAYS DOG)",
      "meaning": "A little astronaut pup with a soft, fluffy coat and a big sense of adventure. Space Dog is perfect for dreamers who love a good cuddle, even out of this world.",
      "origin": "<em>Space</em> comes from the Latin <em>spatium</em>, meaning room or distance. <em>Dog</em> is an old English word, <em>docga</em>, whose own beginnings are a bit of a mystery."
    },
    "facts": [
      "Medium · 25 cm",
      "Machine washable"
    ],
    "info": [
      [
        "Size",
        "Medium · 25 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ]
    ],
    "friends": [
      "scottiedog",
      "smudgepuppy",
      "black_creampuppy",
      "sheepdog"
    ]
  },
  "bunny": {
    "name": "Bashful Bunny",
    "price": 1200,
    "fallback": "animals/bunny.png",
    "about": {
      "spoken": "(BASH-ful BUN-ee)",
      "meaning": "A small, floppy-eared friend with a super soft coat. Shy at first, snuggly forever, and the sweetest first friend for little cuddles.",
      "origin": "<em>Bashful</em> is an old word for shy and sweet, the kind of shy that blushes. <em>Bunny</em> began as &ldquo;bun,&rdquo; a pet name for a rabbit. Put them together and you get a friend who hides behind his ears until you say hello."
    },
    "facts": [
      "Small · 18 cm",
      "Machine washable",
      "Personalize me"
    ],
    "info": [
      [
        "Size",
        "Small · 18 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Personalize",
        "Stitched by hand on the ear, up to 11 characters. Allow 3 extra business days."
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ],
      [
        "Safe for",
        "Little ones."
      ]
    ],
    "reviewsHTML": "<li class=\"rvw-card glass\">\n<div class=\"rvw-top\"><span class=\"rvw-av\" aria-hidden=\"true\">M</span><div class=\"rvw-who\"><b>Mia R.</b><small>Quezon City</small></div><span class=\"rvw-badge\">Verified buyer</span></div>\n<div class=\"rvw-stars\" role=\"img\" aria-label=\"5 out of 5\">★★★★★</div>\n<h3>Softest bunny ever</h3>\n<p>The fur is so soft and the stitched name on the ear looks adorable. It came gift wrapped too!</p>\n</li>\n<li class=\"rvw-card glass\" style=\"animation-delay:.08s\">\n<div class=\"rvw-top\"><span class=\"rvw-av\" aria-hidden=\"true\">J</span><div class=\"rvw-who\"><b>Jelo T.</b><small>Cebu</small></div><span class=\"rvw-badge\">Verified buyer</span></div>\n<div class=\"rvw-stars\" role=\"img\" aria-label=\"5 out of 5\">★★★★★</div>\n<h3>Perfect first friend</h3>\n<p>Just the right size for little hands, and it survived the washing machine with no problem. Shipping was quick too.</p>\n</li>",
    "stitchedSub": "Every name is stitched by hand on the ear.",
    "stitched": [
      {
        "img": "personalized/bunny1.png",
        "alt": "Bashful Bunny with a name stitched on its ear"
      },
      {
        "img": "personalized/bunny2.png",
        "alt": "Another Bashful Bunny with a name stitched on its ear"
      },
      {
        "img": "personalized/bunny3.png",
        "alt": "A third Bashful Bunny with a name stitched on its ear"
      }
    ],
    "friends": [
      "daffodilbear",
      "woollylamb",
      "leolabear",
      "frog"
    ],
    "choices": [
      {
        "name": "silver",
        "hex": "#BCC1C7",
        "glow": "#9FB2CC",
        "img": "animals/bunny/silver.png"
      },
      {
        "name": "fawn",
        "hex": "#B3A06F",
        "glow": "#C9A55B",
        "img": "animals/bunny/fawn.png"
      },
      {
        "name": "cream",
        "hex": "#F2E7D2",
        "glow": "#F5D58A",
        "img": "animals/bunny/cream.png"
      },
      {
        "name": "tulip",
        "hex": "#E0869A",
        "glow": "#F28AA6",
        "img": "animals/bunny/tulip.png"
      },
      {
        "name": "blue",
        "hex": "#9DB8D4",
        "glow": "#6FB2F2",
        "img": "animals/bunny/blue.png"
      }
    ],
    "start": 2,
    "cardImg": "animals/bunny.png",
    "tag": "Personalize Me"
  },
  "bear": {
    "name": "Bartholomew Bear",
    "price": 1200,
    "fallback": "animals/bartholomewbear.png",
    "about": {
      "spoken": "(bar-THOL-oh-myoo BAIR)",
      "meaning": "A big-hearted bear with a squishy tummy and a cozy jumper. Always ready for a hug, and happiest when he is wearing his very own name.",
      "origin": "<em>Bartholomew</em> comes from an old name meaning &ldquo;son of Talmai.&rdquo; <em>Bear</em> comes from an old word for &ldquo;the brown one.&rdquo; Put them together and you get a gentle, honey-brown friend with a very grand name and a very warm jumper."
    },
    "facts": [
      "Medium · 25 cm",
      "Machine washable",
      "Personalize me"
    ],
    "info": [
      [
        "Size",
        "Medium · 25 cm"
      ],
      [
        "Care",
        "Machine washable"
      ],
      [
        "Personalize",
        "Stitched by hand on the jumper, up to 11 characters. Allow 3 extra business days."
      ],
      [
        "Delivery",
        "3 to 5 business days. Free shipping from ₱1,500."
      ],
      [
        "Gift bag",
        "Add one for ₱200 in your bag."
      ],
      [
        "Safe for",
        "Little ones."
      ]
    ],
    "reviewsHTML": "<li class=\"rvw-card glass\">\n<div class=\"rvw-top\"><span class=\"rvw-av\" aria-hidden=\"true\">M</span><div class=\"rvw-who\"><b>Mia R.</b><small>Quezon City</small></div><span class=\"rvw-badge\">Verified buyer</span></div>\n<div class=\"rvw-stars\" role=\"img\" aria-label=\"5 out of 5\">★★★★★</div>\n<h3>Cosiest jumper ever</h3>\n<p>The maroon jumper is so cozy and the stitched name on the front looks adorable. It was packed so nicely too!</p>\n</li>\n<li class=\"rvw-card glass\" style=\"animation-delay:.08s\">\n<div class=\"rvw-top\"><span class=\"rvw-av\" aria-hidden=\"true\">J</span><div class=\"rvw-who\"><b>Jelo T.</b><small>Cebu</small></div><span class=\"rvw-badge\">Verified buyer</span></div>\n<div class=\"rvw-stars\" role=\"img\" aria-label=\"5 out of 5\">★★★★★</div>\n<h3>Looks so smart</h3>\n<p>Just the right size for a big hug, and the navy jumper and its stitched name survived the washing machine with no problem. Shipping was quick too.</p>\n</li>",
    "stitchedSub": "Every name is stitched by hand on the jumper.",
    "stitched": [
      {
        "img": "animals/bear/bearjumper1.png",
        "alt": "Bartholomew Bear with a name stitched on its jumper"
      },
      {
        "img": "animals/bear/bearjumper2.png",
        "alt": "Another Bartholomew Bear with a name stitched on its jumper"
      }
    ],
    "friends": [
      "daffodilbear",
      "woollylamb",
      "leolabear",
      "frog"
    ],
    "browse": [
      {
        "name": "bear",
        "hex": "#C79A63",
        "glow": "#F5D58A",
        "img": "animals/bartholomewbear.png"
      },
      {
        "name": "bear side",
        "hex": "#C79A63",
        "glow": "#F5D58A",
        "img": "animals/bear/bear1.png"
      },
      {
        "name": "bear back",
        "hex": "#C79A63",
        "glow": "#F5D58A",
        "img": "animals/bear/bear2.png"
      }
    ],
    "choices": [
      {
        "name": "maroon",
        "hex": "#7B1E2B",
        "glow": "#B03A4C",
        "thread": "#F6E7D0",
        "img": "animals/bear/bearmaroon.png"
      },
      {
        "name": "navy",
        "hex": "#1F2F57",
        "glow": "#3F5FA8",
        "thread": "#F6E7D0",
        "img": "animals/bear/bearnavy.png"
      },
      {
        "name": "white",
        "hex": "#F4F1EA",
        "glow": "#E8DFC8",
        "thread": "#7B1E2B",
        "img": "animals/bear/bearwhite.png"
      }
    ],
    "start": 0,
    "cardImg": "animals/bartholomewbear.png",
    "tag": "Personalize Me"
  }
};

  const TRENDING = ["bunny", "daffodilbear", "bear", "leolabear"];
  // animals that don't have their details here yet (they still open their old page)
  const OTHERS = {
    seagull: { name: "Chip Seagull", price: 800, cardImg: "animals/chipseagull.png", href: "seagull.html" }
  };

  /* ---------- B. OLD LINKS (frog.html ...) now open animalproduct.html?id=frog ---------- */
  const ALIAS = { bartholomewbear: "bear" };
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const m = a.getAttribute("href").match(/^(?:\.\/)?([\w-]+)\.html(#.*)?$/);
    if (!m) return;
    const id = ALIAS[m[1]] || m[1];
    if (Object.hasOwn(PRODUCTS, id)) a.setAttribute("href", "animalproduct.html?id=" + id + (m[2] || ""));
  }, true);

  const $ = id => document.getElementById(id);
  if (!$("pdHero")) return;                       // other pages (animals.html) only need the link fix

  const ID = new URLSearchParams(location.search).get("id");
  if (!Object.hasOwn(PRODUCTS, ID)) { location.replace("animals.html"); return; }
  const P = PRODUCTS[ID];
  const isPz = !!P.choices;                       // true = can be personalized
  const NAME = P.name, KEY = NAME.toUpperCase(), PRICE = P.price;
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const money = n => "₱" + n.toLocaleString("en-US");

  const card = id => {                            // a "Meet my friends / Trending" card
    id = ALIAS[id] || id;
    const x = PRODUCTS[id] || OTHERS[id];
    return { name: x.name.toUpperCase(), price: money(x.price), img: x.cardImg || x.photos[0].img,
             tag: x.tag || "", stars: 5, href: x.href || "animalproduct.html?id=" + id };
  };

  /* ---------- C. FILL THE PAGE ---------- */
  Object.entries(P.vars || {}).forEach(([k, v]) => document.documentElement.style.setProperty(k, v.trim()));
  document.body.classList.add("is-" + ID);
  if (isPz) document.body.classList.add("has-pz");
  else document.querySelectorAll("[data-pz]").forEach(el => el.remove());

  document.title = "snugly | " + NAME;
  $("pName").textContent = $("pDfn").textContent = NAME;
  $("pPrice").textContent = money(PRICE);
  $("pSpoken").innerHTML = P.about.spoken;
  $("pMeaning").innerHTML = P.about.meaning;
  $("pOrigin").innerHTML = P.about.origin;
  $("pFacts").innerHTML = P.facts.map(f => `<li>${f}</li>`).join("");
  $("pInfo").innerHTML = P.info.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("");
  $("buyRow").dataset.name = $("wishB").dataset.name = KEY;
  $("wishB").setAttribute("aria-label", "Add " + NAME + " to wishlist");
  if (P.reviewsHTML) $("rvwList").insertAdjacentHTML("afterbegin", P.reviewsHTML);

  /* ---------- D. PICTURES ---------- */
  // browse = pictures shown first. choices = colors/jumpers in the personalize panel.
  const browse = P.browse || P.choices || P.photos;
  const separate = !!P.browse;                    // bear: the jumpers are different pictures from the bears
  const FALLBACK = P.fallback || browse[0].img;
  let mode = "browse";
  const pick = { browse: P.start || 0, pz: 0 };
  const key = () => separate && mode === "pz" ? "pz" : "browse";
  const list = () => key() === "pz" ? P.choices : browse;
  const labelOf = c => c.label || cap(c.name);

  const hero = $("pdHero"), big = $("bigImg"), thumbs = $("thumbs"), prevBtn = $("prev"), nextBtn = $("next");
  let ths = [], psws = [];

  function buildThumbs() {
    thumbs.innerHTML = list().map(c => `
      <button class="th" type="button" aria-pressed="false" aria-label="${labelOf(c)}" data-label="${labelOf(c)}" style="--c:${c.hex || P.tint}"><img src="${c.img}" alt="" draggable="false"
        onerror="this.onerror=null;this.src='${FALLBACK}'"></button>`).join("");
    ths = [...thumbs.querySelectorAll(".th")];
  }

  function placePswPill() {
    if (!isPz) return;
    const b = psws[separate ? pick.pz : pick.browse];
    $("pswPill").style.setProperty("--x", b.offsetLeft + "px");
    $("pswPill").style.setProperty("--w", b.offsetWidth + "px");
  }

  function update(prev) {
    const L = list(), i = pick[key()], c = L[i];
    ths.forEach((b, k) => { b.classList.toggle("is-on", k === i); b.setAttribute("aria-pressed", k === i); });
    big.onerror = () => { big.onerror = null; big.src = FALLBACK; };
    big.src = c.img;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === L.length - 1;

    if (!isPz) big.alt = NAME + ", photo " + (i + 1);
    else {
      const chosen = separate ? pick.pz : pick.browse;
      psws.forEach((b, k) => { b.classList.toggle("is-on", k === chosen); b.setAttribute("aria-pressed", k === chosen); });
      document.documentElement.style.setProperty("--glow", c.glow);
      const jumper = separate && mode === "pz";
      big.alt = separate ? (jumper ? NAME + " in a " + c.name + " jumper" : NAME + " (" + c.name + ")") : cap(c.name) + " " + NAME;
      const tag = $("colorName");
      tag.textContent = jumper ? c.name + " jumper" : c.name;
      if (!separate) { tag.classList.remove("swap"); void tag.offsetWidth; tag.classList.add("swap"); }
      if (separate) hero.style.setProperty("--thread", P.choices[pick.pz].thread);
      placePswPill();
    }
    const t = ths[i];
    thumbs.scrollTo({ left: t.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2, behavior: prev == null ? "auto" : "smooth" });
  }

  function go(n) {
    const k = key();
    n = Math.max(0, Math.min(list().length - 1, n));
    if (n === pick[k]) return;
    const prev = pick[k]; pick[k] = n; update(prev);
    if (isPz && !separate) { hero.classList.remove("pop"); void hero.offsetWidth; hero.classList.add("pop"); }
  }

  prevBtn.addEventListener("click", () => go(pick[key()] - 1));
  nextBtn.addEventListener("click", () => go(pick[key()] + 1));
  thumbs.addEventListener("click", e => { const b = e.target.closest(".th"); if (b) go(ths.indexOf(b)); });
  let startX = null;
  hero.addEventListener("pointerdown", e => { startX = e.clientX; });
  addEventListener("pointerup", e => {
    if (startX == null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 45) go(pick[key()] + (dx < 0 ? 1 : -1));
  });
  addEventListener("pointercancel", () => { startX = null; });
  addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "ArrowLeft")  go(pick[key()] - 1);
    if (e.key === "ArrowRight") go(pick[key()] + 1);
  });

  /* ---------- E. ADD TO BAG + WISHLIST (logic lives in shared.js) ---------- */
  const bagName = isPz ? NAME : KEY;
  $("buyBtn").addEventListener("click", () => {
    if (!isPz) return Snugly.addToBag({ name: bagName, price: PRICE, img: P.photos[0].img, tint: P.tint });
    const c = browse[pick.browse];
    Snugly.addToBag({ name: bagName, price: PRICE, img: c.img, variant: cap(c.name), tint: c.hex });
  });
  const wishB = $("wishB");
  wishB.insertAdjacentHTML("beforeend", Snugly.pawIcon);
  if (Snugly.isWished(KEY)) {
    wishB.classList.add("is-on");
    wishB.setAttribute("aria-pressed", "true");
    wishB.querySelector(".tip").textContent = "added to wishlist";
  }
  Snugly.bindProductGrid($("buyRow"));

  /* ---------- F. PERSONALIZE PANEL (bunny + bear) ---------- */
  function setupPz() {
    const pdp = $("pdp"), pz = $("pz"), pzBtn = $("pzBtn"), pzText = $("pzText"), pzOk = $("pzOk"), pzAdd = $("pzAdd");
    const FEE = Snugly.PERSONALIZE_FEE;
    $("pzName").textContent  = NAME;
    $("pzBase").textContent  = Snugly.money(PRICE);
    $("pzFee").textContent   = "+" + Snugly.money(FEE);
    $("pzTotal").textContent = Snugly.money(PRICE + FEE);
    pzAdd.textContent        = "ADD TO BAG · " + Snugly.money(PRICE + FEE);
    $("stitchedSub").textContent = P.stitchedSub;
    $("sxGrid").innerHTML = P.stitched.map(s => `<li class="sx glass"><figure class="sx-pic"><img src="${s.img}" alt="${s.alt}" loading="lazy"></figure></li>`).join("");
    if (separate) $("pzSw").parentElement.querySelector("h3").textContent = "Choose a jumper";

    $("pzSw").insertAdjacentHTML("beforeend", P.choices.map(c => `
      <button class="psw" type="button" aria-pressed="false" aria-label="${cap(c.name)}" style="--c:${c.hex}"><i></i></button>`).join(""));
    psws = [...$("pzSw").querySelectorAll(".psw")];
    psws.forEach((b, i) => b.addEventListener("click", () => go(i)));

    function togglePz(open) {
      pz.classList.toggle("is-open", open);
      pz.inert = !open;
      pdp.classList.toggle("is-pz", open);
      pzBtn.classList.toggle("is-on", open);
      pzBtn.setAttribute("aria-expanded", open);
      const m = open ? "pz" : "browse";
      if (separate && m !== mode) { mode = m; buildThumbs(); update(null); }
      if (open) {
        placePswPill();
        setTimeout(() => pz.scrollIntoView({ behavior: "smooth", block: "nearest" }), 350);
        if (matchMedia("(hover: hover)").matches) setTimeout(() => pzText.focus({ preventScroll: true }), 650);
      }
    }
    pzBtn.addEventListener("click", () => togglePz(!pz.classList.contains("is-open")));

    // reopen the panel after coming back from "How personalizing works"
    const REOPEN = "snugly:reopenPz";
    $("howLink").addEventListener("click", () => { try { sessionStorage.setItem(REOPEN, "1"); } catch {} });
    addEventListener("pageshow", e => {
      let flag = null;
      try { flag = sessionStorage.getItem(REOPEN); sessionStorage.removeItem(REOPEN); } catch {}
      if (flag && !e.persisted) togglePz(true);
    });

    $("pzRand").addEventListener("click", () => {
      const now = separate ? pick.pz : pick.browse;
      let n;
      do { n = Math.floor(Math.random() * P.choices.length); } while (n === now && P.choices.length > 1);
      go(n);
    });

    function sync() {
      const t = pzText.value.trim(), stitch = $("bigStitch");
      $("pzCnt").textContent = pzText.value.length + "/11";
      stitch.textContent = t; stitch.classList.toggle("has", !!t);
      const ready = !!t && pzOk.checked;
      pzAdd.disabled = !ready;
      $("pzHint").classList.toggle("is-ok", ready);
    }
    pzText.addEventListener("input", sync);
    pzOk.addEventListener("change", sync);

    function add() {
      const t = pzText.value.trim();
      if (!t || !pzOk.checked) return;
      const c = P.choices[separate ? pick.pz : pick.browse];
      Snugly.addToBag({ name: NAME, price: PRICE, img: c.img, variant: cap(c.name) + (separate ? " jumper" : ""), tint: c.hex, text: t });
      pzText.value = ""; pzOk.checked = false; sync(); togglePz(false);
    }
    pzAdd.addEventListener("click", add);
    pzText.addEventListener("keydown", e => { if (e.key === "Enter") add(); });
    sync();
    addEventListener("resize", placePswPill);
    if (document.fonts) document.fonts.ready.then(placePswPill);
  }

  buildThumbs();
  if (isPz) setupPz();
  update(null);

  /* ---------- 3. ABOUT THIS FRIEND (the header's ABOUT link opens it too) ---------- */
  (() => {
    const card = $("about"), btn = $("aboutBtn"), body = $("aboutBody");
    const set = open => { card.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open); body.inert = !open; };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    document.querySelectorAll('a[href="#about"]').forEach(a => a.addEventListener("click", () => set(true)));
    if (location.hash === "#about") set(true);
  })();

  /* ---------- 4. REVIEWS: up to 3 photos. They only live in this page until you hook up a backend. ---------- */
  (() => {
    const wrap = $("rvwFormWrap"), openBtn = $("rvwOpen"), form = $("rvwForm"), list = $("rvwList");
    const pick = $("rvwPick"), fileIn = $("rvwFile"), addBtn = $("rvwAdd"), up = $("rvwUp"), err = $("rvwErr");
    const lb = $("rvwLb"), lbImg = lb.querySelector("img");
    const MAX = 3, MAX_MB = 5;
    let rating = 0, ups = [];
    // products with starter reviews already have them in the list
    const reviews = Array(list.querySelectorAll(".rvw-card").length).fill(5);
    const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
    const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function summary() {
      const n = reviews.length;
      const avg = n ? reviews.reduce((a, b) => a + b, 0) / n : 0;
      const count = n === 0 ? "No reviews yet" : n + (n === 1 ? " review" : " reviews");
      $("rvwAvg").textContent = avg.toFixed(1);
      $("rvwAvgStars").textContent = stars(Math.round(avg));
      $("rvwCount").textContent = count;
      $("rvTabAvg").textContent = $("rvLinkAvg").textContent = avg.toFixed(1);
      $("rvTabCount").textContent = $("rvLinkCount").textContent = count;
      $("rvLinkStars").textContent = stars(Math.round(avg));
      $("rvwEmpty").hidden = n > 0;
    }
    function setOpen(o) {
      wrap.classList.toggle("is-open", o); wrap.inert = !o; openBtn.setAttribute("aria-expanded", o);
      if (o) setTimeout(() => { wrap.scrollIntoView({ behavior: "smooth", block: "nearest" }); $("rvwName").focus({ preventScroll: true }); }, 400);
    }
    openBtn.addEventListener("click", () => setOpen(!wrap.classList.contains("is-open")));
    $("rvwCancel").addEventListener("click", () => setOpen(false));

    for (let i = 1; i <= 5; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = "★"; b.setAttribute("role", "radio");
      b.setAttribute("aria-label", i + (i === 1 ? " star" : " stars")); b.setAttribute("aria-checked", "false");
      b.addEventListener("click", () => { rating = i; paintPick(); });
      pick.appendChild(b);
    }
    function paintPick() { [...pick.children].forEach((b, k) => { b.classList.toggle("is-on", k < rating); b.setAttribute("aria-checked", k + 1 === rating); }); }

    function drawThumbs() {
      up.querySelectorAll(".rvw-thumb").forEach(t => t.remove());
      ups.forEach((p, i) => {
        const t = document.createElement("div");
        t.className = "rvw-thumb";
        t.innerHTML = `<img src="${p.url}" alt="Your photo ${i + 1}"><button type="button" aria-label="Remove photo ${i + 1}">&times;</button>`;
        t.querySelector("button").addEventListener("click", () => { URL.revokeObjectURL(p.url); ups.splice(i, 1); drawThumbs(); });
        up.insertBefore(t, addBtn);
      });
      addBtn.hidden = ups.length >= MAX;
    }
    addBtn.addEventListener("click", () => fileIn.click());
    fileIn.addEventListener("change", () => {
      err.textContent = "";
      for (const f of fileIn.files) {
        if (ups.length >= MAX) { err.textContent = "You can add up to 3 photos."; break; }
        if (!f.type.startsWith("image/")) { err.textContent = "Please choose image files only."; continue; }
        if (f.size > MAX_MB * 1024 * 1024) { err.textContent = `"${f.name}" is over ${MAX_MB} MB.`; continue; }
        ups.push({ url: URL.createObjectURL(f) });
      }
      fileIn.value = ""; drawThumbs();
    });

    const closeLb = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); };
    list.addEventListener("click", e => {
      const b = e.target.closest(".rvw-photos button");
      if (!b) return;
      lbImg.src = b.querySelector("img").src;
      lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
    });
    lb.addEventListener("click", e => { if (e.target === lb || e.target.closest("#rvwLbX")) closeLb(); });
    addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("rvwName").value.trim(), head = $("rvwHead").value.trim(), text = $("rvwText").value.trim();
      if (!name) { err.textContent = "Please add your name."; return $("rvwName").focus(); }
      if (!rating) { err.textContent = "Please pick a star rating."; return; }
      if (text.length < 5) { err.textContent = "Please write a few words about your friend."; return $("rvwText").focus(); }
      err.textContent = "";
      const li = document.createElement("li");
      li.className = "rvw-card glass";
      li.innerHTML = `
        <div class="rvw-top"><span class="rvw-av" aria-hidden="true">${esc(name[0].toUpperCase())}</span><div class="rvw-who"><b>${esc(name)}</b><small>Just now</small></div></div>
        <div class="rvw-stars" role="img" aria-label="${rating} out of 5">${stars(rating)}</div>
        ${head ? `<h3>${esc(head)}</h3>` : ""}
        <p>${esc(text)}</p>
        ${ups.length ? `<div class="rvw-photos">${ups.map((p, i) => `<button type="button" aria-label="View photo ${i + 1}"><img src="${p.url}" alt="Photo from ${esc(name)}'s review"></button>`).join("")}</div>` : ""}`;
      list.prepend(li);
      reviews.push(rating);
      summary();
      form.reset(); rating = 0; paintPick(); ups = []; drawThumbs(); setOpen(false);
      li.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    summary();
  })();

  /* ---------- 5. REVIEWS SIDE PANEL ---------- */
  (() => {
    const pd = $("pd"), panel = $("rvPanel"), tab = $("rvTab"), link = $("rvLink");
    const set = open => {
      pd.classList.toggle("is-open", open);
      document.body.classList.toggle("rv-open", open);
      panel.inert = !open;
      tab.setAttribute("aria-expanded", open);
      link.setAttribute("aria-expanded", open);
    };
    tab.addEventListener("click", () => set(true));
    link.addEventListener("click", () => set(!pd.classList.contains("is-open")));
    $("rvX").addEventListener("click", () => set(false));
    $("rvBack").addEventListener("click", () => set(false));
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
    if (location.hash === "#reviews") set(true);
    const tabs = [...panel.querySelectorAll(".rv-t")];
    tabs.forEach(b => b.addEventListener("click", () => {
      tabs.forEach(x => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on); $(x.dataset.pane).hidden = !on; });
    }));
  })();

  /* ---------- 6. MEET MY FRIENDS | TRENDING ---------- */
  (() => {
    const { productCardHTML, bindProductGrid } = Snugly;
    const grid = $("moreGrid"), pill = $("morePill");
    const tabs = [...document.querySelectorAll(".more-tab")];
    const lists = { friends: P.friends.map(card), trending: TRENDING.filter(k => k !== ID).map(card) };
    const render = k => { grid.innerHTML = lists[k].map(productCardHTML).join(""); };
    const movePill = () => {
      const on = document.querySelector(".more-tab.is-on");
      pill.style.left = on.offsetLeft + "px";
      pill.style.width = on.offsetWidth + "px";
    };
    tabs.forEach(t => t.addEventListener("click", () => {
      tabs.forEach(x => { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", x === t); });
      movePill(); render(t.dataset.tab);
    }));
    bindProductGrid(grid);
    render("friends"); movePill();
    addEventListener("resize", movePill);
    if (document.fonts) document.fonts.ready.then(movePill);
  })();
})();