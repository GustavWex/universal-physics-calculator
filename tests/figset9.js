/* Set 9 for tests/figdescribe.js: written from outside the project, without access to the rules.
   [text with options, kind, panel data, key, reason for the key]. Keys checked by hand. */
module.exports = [
 [
  "A block slides down a smooth incline. No rope or other object touches it. Which arrows show forces acting on the block?\n\nA) K and L only\nB) K, L and N\nC) L, M and P\nD) K, M and P",
  "arrows",
  {
   "letters": "KLMNP",
   "rows": {
    "K": "down",
    "L": "perpendicular to the incline (away from it)",
    "M": "up along the incline",
    "N": "down along the incline",
    "P": "into the incline"
   }
  },
  [
   "A"
  ],
  "Only gravity (down) and the normal force (perpendicular, away) act on a block on a smooth incline."
 ],
 [
  "A block is pulled up a rough incline by a rope parallel to the incline, and it is moving up the incline. Select all arrows that show forces acting on the block.\n\nA) Arrow R\nB) Arrow S\nC) Arrow W\nD) Arrow X\nE) Arrow T\nF) Arrow U",
  "arrows",
  {
   "letters": "RSTUWX",
   "rows": {
    "R": "down along the incline",
    "S": "up along the incline",
    "T": "down",
    "U": "perpendicular to the incline (away from it)",
    "W": "into the incline",
    "X": "up"
   }
  },
  [
   "A",
   "B",
   "E",
   "F"
  ],
  "Friction opposes upward motion (down the incline), tension up the incline, gravity down, normal perpendicular away."
 ],
 [
  "A block is pulled to the right over a rough floor by a rope that slants upward, and the block slides to the right. Which arrows show forces acting on the block?\n\nA) K, L, M and N\nB) K, L, M and P\nC) K, L, N and Q\nD) L, M, N and P",
  "arrows",
  {
   "letters": "KLMNPQ",
   "rows": {
    "K": "up-right",
    "L": "up",
    "M": "down",
    "N": "left",
    "P": "right",
    "Q": "down-left"
   }
  },
  [
   "A"
  ],
  "Tension up-right, normal up, gravity down, kinetic friction left opposing rightward motion."
 ],
 [
  "A block on a rough horizontal table is tied to a rope that runs over a pulley at the left edge to a hanging mass. The pull from the rope is constant and larger than the friction force. The block is pushed to the right, moves right, stops, and then moves back to the left. The positive direction is to the right. Which graph shows the acceleration of the block as a function of time?\n\nA) Graph P\nB) Graph Q\nC) Graph R\nD) Graph S\nE) Graph T",
  "steps",
  {
   "letters": "PQRST",
   "q": "a",
   "rows": {
    "P": "-1, -4",
    "Q": "-4, -1",
    "R": "4, 1",
    "S": "-2, -2",
    "T": "1, 4"
   }
  },
  [
   "B"
  ],
  "Pull is left; moving right friction is also left so a is large negative; moving left friction is right so a is smaller negative."
 ],
 [
  "A block slides up a rough incline after a push, momentarily stops, and then slides back down (the incline is steep enough that static friction cannot hold it). Take the positive direction as down along the incline. Which graph shows the acceleration of the block as a function of time?\n\nA) K\nB) L\nC) M\nD) N\nE) P",
  "steps",
  {
   "letters": "KLMNP",
   "q": "a",
   "rows": {
    "K": "-5, -1",
    "L": "1, 5",
    "M": "5, 1",
    "N": "5, 5",
    "P": "-1, -5"
   }
  },
  [
   "C"
  ],
  "Up: gravity component and friction both down the incline so a is large positive; down: friction opposes so a is smaller positive."
 ],
 [
  "A block on a rough table is connected by a rope over a pulley at the right edge to a hanging mass, so the constant pull on the block is directed to the right and exceeds the friction force. The block is given a shove to the left, moves left, stops, and then moves back to the right. The positive direction is to the right. Which graph shows the acceleration?\n\nA) Graph Y\nB) Graph W\nC) Graph Z\nD) Graph X",
  "steps",
  {
   "letters": "WXYZ",
   "q": "a",
   "rows": {
    "W": "-3, -1",
    "X": "3, 1",
    "Y": "1, 3",
    "Z": "-1, -3"
   }
  },
  [
   "D"
  ],
  "Pull is right; moving left friction is right so a = (P+f)/m positive and large; moving right friction is left so a = (P-f)/m smaller positive."
 ],
 [
  "The graph shows x(t) of an object. Which graph shows its velocity as a function of time?\n\nA) Graph K\nB) Graph L\nC) Graph M\nD) None of the above",
  "deriv",
  {
   "g": "x",
   "tp": "max 1, min 3",
   "letters": "KLM",
   "rows": {
    "K": {
     "s": "+",
     "z": "1, 3"
    },
    "L": {
     "s": "-",
     "z": "1, 3"
    },
    "M": {
     "s": "+",
     "z": "2"
    }
   }
  },
  [
   "A"
  ],
  "x rises then max at 1 (v>0, zero at 1), falls to min at 3 (v<0), then rises: v starts positive, zeros at 1 and 3."
 ],
 [
  "The graph shows v(t) of an object. Which graph shows its acceleration?\n\nA) The graph labelled Q.\nB) The graph labelled R.\nC) The graph labelled P.\nD) None of these.",
  "deriv",
  {
   "g": "v",
   "tp": "min 1, max 2.5",
   "letters": "PQR",
   "rows": {
    "P": {
     "s": "-",
     "z": "1, 2.5"
    },
    "Q": {
     "s": "+",
     "z": "1, 2.5"
    },
    "R": {
     "s": "-",
     "z": "1.75"
    }
   }
  },
  [
   "C"
  ],
  "v decreases to a minimum at 1 so a starts negative; a = 0 at the min (1) and max (2.5) of v."
 ],
 [
  "The graph shows x(t) of an object. Which graph shows its velocity?\n\nA) Graph S\nB) Graph T\nC) Graph U\nD) None of the above",
  "deriv",
  {
   "g": "x",
   "tp": "max 2, min 4, max 6",
   "letters": "STU",
   "rows": {
    "S": {
     "s": "+",
     "z": "2, 4"
    },
    "T": {
     "s": "-",
     "z": "2, 4, 6"
    },
    "U": {
     "s": "+",
     "z": "2, 5, 6"
    }
   }
  },
  [
   "D"
  ],
  "v should start positive and cross zero at 2, 4 and 6; no option matches."
 ],
 [
  "The figure shows x(t) for two objects that meet at time t0. Consider these statements.\n\nK. The objects are at the same position at t0.\nL. The objects have the same velocity at t0.\nM. The objects have travelled the same distance between t = 0 and t0.\nN. The objects have the same average velocity between t = 0 and t0.\n\nWhich statements are true?\n\nA) K and N only\nB) K, M and N only\nC) L and M only\nD) K, L, M and N",
  "twoxt",
  {
   "start": true,
   "cross": true,
   "turn": "none",
   "slope": "diff"
  },
  [
   "B"
  ],
  "Same start and same position at t0 gives same displacement and average velocity; neither turns back so distance equals displacement; slopes differ so velocities differ."
 ],
 [
  "The figure shows two objects moving along the x-axis. Which one of the following statements is true?\n\nA) The objects have the same average velocity between t = 0 and t0.\nB) The objects have travelled the same distance between t = 0 and t0.\nC) The objects have the same average speed between t = 0 and t0.\nD) The objects have the same velocity at t0.",
  "twoxt",
  {
   "start": true,
   "cross": true,
   "turn": "one",
   "slope": "diff"
  },
  [
   "A"
  ],
  "Same displacement over same time gives same average velocity; the one that turns back travels farther so distance and average speed differ; slopes differ."
 ],
 [
  "Two blocks hang over a light frictionless pulley and are released from rest. Which pair of free-body diagrams (heavier mass M, lighter mass m) is correct just after release?\n\nA) Pair N\nB) Pair K\nC) Pair M\nD) Pair L",
  "fbd",
  {
   "H": "M",
   "L": "m",
   "letters": "KLMN",
   "rows": {
    "K": {
     "hu": 4,
     "hd": 6,
     "lu": 4,
     "ld": 3
    },
    "L": {
     "hu": 6,
     "hd": 6,
     "lu": 3,
     "ld": 3
    },
    "M": {
     "hu": 3,
     "hd": 6,
     "lu": 4,
     "ld": 3
    },
    "N": {
     "hu": 4,
     "hd": 6,
     "lu": 3,
     "ld": 4
    }
   }
  },
  [
   "B"
  ],
  "Tension equal on both (2Mm/(M+m)g = 4 for weights 6 and 3), heavy mass accelerates down (6 > 4), light mass up (4 > 3)."
 ],
 [
  "An Atwood machine is released from rest. Which of the following free-body diagram pairs is correct?\n\nA) The pair labelled R.\nB) The pair labelled P.\nC) The pair labelled S.\nD) The pair labelled Q.",
  "fbd",
  {
   "H": "Y",
   "L": "X",
   "letters": "PQRS",
   "rows": {
    "P": {
     "hu": 3,
     "hd": 6,
     "lu": 3,
     "ld": 2
    },
    "Q": {
     "hu": 6,
     "hd": 6,
     "lu": 2,
     "ld": 2
    },
    "R": {
     "hu": 2,
     "hd": 6,
     "lu": 3,
     "ld": 2
    },
    "S": {
     "hu": 3,
     "hd": 6,
     "lu": 3,
     "ld": 6
    }
   }
  },
  [
   "B"
  ],
  "Weights 6 and 2 give tension 2*6*2/8*... = 3 on both masses; 6 > 3 so heavy accelerates down, 3 > 2 so light up."
 ],
 [
  "Two masses are connected over a pulley and released from rest. Choose the correct pair of free-body diagrams.\n\nA) Z\nB) X\nC) W\nD) Y",
  "fbd",
  {
   "H": "M",
   "L": "m",
   "letters": "WXYZ",
   "rows": {
    "W": {
     "hu": 6,
     "hd": 12,
     "lu": 6,
     "ld": 4
    },
    "X": {
     "hu": 12,
     "hd": 12,
     "lu": 4,
     "ld": 4
    },
    "Y": {
     "hu": 6,
     "hd": 12,
     "lu": 6,
     "ld": 12
    },
    "Z": {
     "hu": 4,
     "hd": 12,
     "lu": 4,
     "ld": 4
    }
   }
  },
  [
   "C"
  ],
  "Weights 12 and 4, tension 2*12*4/16 = 6 equal for both; heavy down net, light up net."
 ],
 [
  "A particle released from rest at the marked point moves to the right in the field shown. Which statement is true?\n\nA) |E(K)| < |E(L)|\nB) The electric potential at M is higher than at N.\nC) The field at M points to the left.\nD) The electric potential at N is higher than at M.",
  "field",
  {
   "q": "positive",
   "mv": "right",
   "rel": [
    [
     "K",
     "denser",
     "L"
    ],
    [
     "M",
     "left",
     "N"
    ]
   ]
  },
  [
   "B"
  ],
  "Positive charge moves along E so E points right; potential falls to the right so V(M) > V(N); K denser so |E(K)| > |E(L)|."
 ],
 [
  "A negatively charged particle released from rest at a marked point moves to the right. Select all true statements.\n\nA) The field at P points to the right.\nB) V(P) < V(Q)\nC) |E(R)| > |E(S)|\nD) V(P) > V(Q)\nE) |E(S)| = |E(T)|",
  "field",
  {
   "q": "negative",
   "mv": "right",
   "rel": [
    [
     "P",
     "right",
     "Q"
    ],
    [
     "R",
     "sparser",
     "S"
    ],
    [
     "S",
     "equal",
     "T"
    ]
   ]
  },
  [
   "D",
   "E"
  ],
  "Negative charge moves opposite to E so E points left; V rises to the right so V(P) > V(Q); R sparser so |E(R)| < |E(S)|; S and T equal density."
 ],
 [
  "A positive particle released from rest moves to the left. Which statement is correct?\n\nA) |E(Y)| < |E(Z)|\nB) V(Z) is lower than V(W).\nC) The field at W points to the right.\nD) |E(Y)| > |E(Z)|\nE) V(W) > V(Z)",
  "field",
  {
   "q": "positive",
   "mv": "left",
   "rel": [
    [
     "Y",
     "denser",
     "Z"
    ],
    [
     "Z",
     "right",
     "W"
    ]
   ]
  },
  [
   "D"
  ],
  "Positive moves left so E points left and V increases to the right: V(Z) > V(W); Y denser so |E(Y)| > |E(Z)|."
 ],
 [
  "A planet moves on the elliptical orbit shown around a star. Which statement locates the star?\n\nA) At the centre of the ellipse.\nB) At the focus nearer point B than the other focus.\nC) At the focus farther from point B.\nD) At point B itself.",
  "orbit",
  {
   "p": "B"
  },
  [
   "B"
  ],
  "Speed is greatest at closest approach, so the star is at the focus nearer that point."
 ],
 [
  "The velocity arrows of a planet are drawn at four points on its orbit. At which point is the planet closest to the star?\n\nA) Point C\nB) Point D\nC) Point B\nD) Point A",
  "orbit",
  {
   "p": "A"
  },
  [
   "D"
  ],
  "Longest velocity arrow means highest speed, which occurs at the point nearest the star."
 ],
 [
  "A satellite orbits a star on the ellipse shown, with velocity arrows drawn at the marked points. Where is the star?\n\nA) At the centre of the ellipse.\nB) At the focus nearer the point where the arrows are longest.\nC) At the focus nearer the point where the arrows are shortest.\nD) At either focus; the speed does not depend on position.",
  "orbit",
  {
   "p": "C"
  },
  [
   "B"
  ],
  "By Kepler's second law speed is greatest nearest the star, i.e. at the focus nearer the fastest point."
 ],
 [
  "A spring is held at both ends and the ends are moved by the distances shown (ΔxA and ΔxB are positive magnitudes). The spring constant is k. What is the magnitude of the force on end B?\n\nA) kΔxA\nB) k(ΔxB − ΔxA)\nC) k(ΔxA + ΔxB)\nD) 2kΔxB",
  "spring",
  {
   "a": "left",
   "b": "right"
  },
  [
   "C"
  ],
  "Ends move apart, so the length change is ΔxA + ΔxB and the force is k times that."
 ],
 [
  "A spring is held at both ends and both ends are moved as shown, with ΔxB larger than ΔxA. The spring constant is k. What is the magnitude of the force on end A?\n\nA) k(ΔxA + ΔxB)\nB) kΔxB\nC) k(ΔxB − ΔxA)\nD) k(ΔxA − ΔxB)",
  "spring",
  {
   "a": "right",
   "b": "right"
  },
  [
   "C"
  ],
  "Both move right, length change is ΔxB - ΔxA, and the force magnitude on each end is k times that."
 ],
 [
  "A spring is held at both ends and both ends are moved as shown, with ΔxA larger than ΔxB. The spring constant is k. Which expression gives the magnitude of the force on end A?\n\nA) k(ΔxA + ΔxB)\nB) k(ΔxA − ΔxB)\nC) kΔxB\nD) kΔxA",
  "spring",
  {
   "a": "left",
   "b": "left"
  },
  [
   "B"
  ],
  "Both move left; length change is ΔxA - ΔxB, so the force magnitude is k(ΔxA - ΔxB)."
 ],
 [
  "A block slides to the right over a rough floor after a push. It is no longer pushed and nothing is attached to it. Which arrows show forces acting on the block?\n\nA) S, T and U only\nB) S, T and V only\nC) S, T, U and V\nD) T and U only",
  "arrows",
  {
   "letters": "STUVW",
   "rows": {
    "S": "up",
    "T": "down",
    "U": "left",
    "V": "right",
    "W": "down-left"
   }
  },
  [
   "A"
  ],
  "Normal force up, gravity down, kinetic friction left; no force in the direction of motion."
 ]
];
