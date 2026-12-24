export type SeriesStatus = "published" | "draft";

export interface Series {
  /** Stable identifier; also sent with analytics click events. */
  id: string;
  /** Exact public series title. */
  title: string;
  genres: string[];
  /** Spoiler-safe marketing hook. */
  description: string;
  /** Path under /public. Official artwork only. */
  coverImage: string;
  /** Optional descriptive alt text; defaults to "Official cover art for <title>". */
  coverAlt?: string;
  /** Omit until a verified Pocket FM show page exists; the card then shows a non-clickable "Coming Soon" state. */
  pocketFmUrl?: string;
  displayOrder: number;
  /** Optional small label shown above the card, e.g. "Featured Romance Drama". */
  featuredLabel?: string;
  /** Only "published" series appear on the site. */
  status: SeriesStatus;
}

export const series: Series[] = [
  {
    id: "the-wife-he-failed",
    title: "The Wife He Failed",
    genres: ["Romance", "Betrayal", "Second Chances"],
    description:
      "When Isabella Morgan was accused of stealing millions, her billionaire husband believed the evidence and divorced her. Three years later, she returns to Manhattan with a thriving business and a daughter Alexander Sterling never knew he had. He wants a second chance. She wants to know who framed her. Their daughter stands to inherit part of the Sterling fortune, and someone in the family already ruined Isabella once to protect it.",
    coverImage: "/images/the-wife-he-failed.png",
    pocketFmUrl:
      "https://pocketfm.com/show/the-wife-he-failed/86452e8079723e6a18dcfaace37efb557d4904e2",
    displayOrder: 1,
    featuredLabel: "Featured Romance Drama",
    status: "published",
  },
  {
    id: "sealed-dragons-awakening",
    title: "Sealed Dragon's Awakening",
    genres: ["Dark Fantasy", "Supernatural", "Revenge"],
    description:
      "Fernando Ashborne gets paid to spot what everyone else misses. He never sees his own betrayal coming. When a conspiracy makes him a target, the overlooked analyst discovers a dragon’s power sealed in his blood. It might keep him alive long enough to find out who set him up. But every time he draws on it, he loses a little more of himself. How much will be left by the time he gets his revenge?",
    coverImage: "/images/sealed-dragons-awakening.png",
    pocketFmUrl:
      "https://pocketfm.com/show/sealed-dragons-awakening/361c2a22e4f6196adcd4bba7178dd411638e0931",
    displayOrder: 2,
    status: "published",
  },
  {
    id: "the-vote-they-feared",
    title: "The Vote They Feared",
    genres: ["Corporate Thriller", "Family Drama", "Secrets"],
    description:
      "Daniel Archer loses a contract after refusing to sign off on a failed freight test. Then he gets a shot at directing the largest voting bloc at Wren Consolidated, and the executive who cut him loose retaliates by rerouting a truck full of groceries away from the town counting on it. As Daniel takes on one of the company’s most powerful men, his eleven-year-old daughter is waiting to see if he’ll keep a simple promise.",
    coverImage: "/images/the-vote-they-feared-v2.png",
    pocketFmUrl:
      "https://pocketfm.com/show/the-vote-they-feared/132e2d777f499374b38eda34fb260d429e996f9b",
    displayOrder: 6,
    status: "published",
  },
  {
    id: "who-gets-the-dawn",
    title: "Who Gets the Dawn?",
    genres: ["Greek Mythology", "Fantasy Adventure", "Family Drama"],
    description:
      "When the sun goes out over Las Cruces, a rescue pilot can’t see the wires below him. Rosa, a solar technician, takes the reins of the sun chariot and lights his landing site. Another road goes dark. Her thirteen-year-old son is on it. Then Rosa learns the gods have been moving dawn from one town to another for generations. If she gives one town its morning back, whose dawn will she take?",
    coverImage: "/images/who-gets-the-dawn.png",
    pocketFmUrl:
      "https://pocketfm.com/show/who-gets-the-dawn/69433db955b2f59e33a3dfc9d91e957690c168f4",
    displayOrder: 4,
    status: "published",
  },
  {
    id: "the-twelve-second-thief",
    title: "The Twelve Second Thief",
    genres: ["Dystopian Fantasy", "Time Magic", "Family Sacrifice"],
    description:
      "Cael Mercer has eleven months left to live. His sister has until midnight. When the Bank claims her life for their father’s debt, a mysterious System lets him turn back twelve seconds. He saves her—but the time comes from his mother’s life. The debt remains. His one chance is gone. Now Cael must expose the truth behind his family’s ruin. How do you fight the people who own tomorrow?",
    coverImage: "/images/the-twelve-second-thief.png",
    pocketFmUrl:
      "https://pocketfm.com/show/the-twelve-second-thief/a4cf86f872428811e1c03857732da1b09e6e2d48",
    displayOrder: 5,
    status: "published",
  },
  {
    id: "the-dead-call-911",
    title: "The Dead Call 911",
    genres: ["Supernatural Suspense", "Mystery", "Family Drama"],
    description:
      "Evan Hale answers 911 calls for a living. Then his sister calls. Tessa died three years ago, but she says their mother has eleven minutes to live—and warns him not to let her open the front door. Evan abandons his dispatch station and races into a storm. He cannot reach the house before the deadline. His mother is alone, and a stranger is waiting outside. Evan has spent years wishing he could hear Tessa’s voice again. Now he must decide whether to trust it, guide his mother through a danger he cannot see, and face the possibility that the night Tessa died was only the beginning.",
    coverImage: "/images/the-dead-call-911.png",
    coverAlt:
      "Cover art for The Dead Call 911: a hand holds a cracked phone showing an incoming call from Tessa Hale, with a storm-lit house in the background.",
    displayOrder: 3,
    status: "published",
  },
];

export function getPublishedSeries(): Series[] {
  return series
    .filter((s) => s.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
