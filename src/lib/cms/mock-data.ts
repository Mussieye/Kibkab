import type {
  BlogPost,
  EventItem,
  GalleryAlbum,
  Leader,
  Ministry,
  Sermon,
} from "@/lib/cms/models";

export const fallbackMinistries: Ministry[] = [
  {
    id: "youth",
    slug: "youth",
    name: "Youth Ministry",
    focus: "Discipleship, mentorship, and Christ-centered identity for teens.",
    schedule: "Fridays, 6:30 PM",
    lead: "Youth Leadership Team",
    summary:
      "A vibrant space where young people grow in scripture, worship, and meaningful friendships.",
  },
  {
    id: "worship",
    slug: "worship",
    name: "Worship Ministry",
    focus: "Leading congregational worship with excellence and reverence.",
    schedule: "Saturdays, 4:00 PM rehearsal",
    lead: "Worship Director",
    summary:
      "Musicians and vocalists serve together to create prayerful worship experiences.",
  },
  {
    id: "outreach",
    slug: "outreach",
    name: "Outreach Ministry",
    focus: "Serving neighborhoods through evangelism and practical support.",
    schedule: "Monthly community outreach",
    lead: "Outreach Coordinators",
    summary:
      "We share the love of Christ through local mission projects, care visits, and service drives.",
  },
  {
    id: "small-groups",
    slug: "small-groups",
    name: "Small Groups Ministry",
    focus: "Bible study, fellowship, and spiritual growth in community.",
    schedule: "Weeknights in homes and online",
    lead: "Small Group Leaders",
    summary:
      "Small groups create a welcoming environment for prayer, encouragement, and accountability.",
  },
];

export const fallbackLeaders: Leader[] = [
  {
    id: "pastor-daniel-bekele",
    name: "Pastor Daniel Bekele",
    role: "Lead Pastor",
    description:
      "Provides spiritual oversight, preaching, and pastoral care for the church family.",
  },
  {
    id: "hannah-tesfaye",
    name: "Hannah Tesfaye",
    role: "Worship Director",
    description:
      "Leads worship teams and helps cultivate a reverent, Christ-centered worship culture.",
  },
  {
    id: "samuel-kassa",
    name: "Samuel Kassa",
    role: "Outreach Coordinator",
    description:
      "Coordinates local outreach efforts, community partnerships, and evangelism initiatives.",
  },
];

export const fallbackSermons: Sermon[] = [
  {
    id: "1",
    title: "Finding Hope in Difficult Times",
    speaker: "Pastor Michael Johnson",
    date: "2026-11-22",
    mediaUrl: "",
    tags: ["hope", "faith", "encouragement"],
    series: "Hope in Christ",
    description: "A call to hold fast to God's promises when circumstances feel heavy.",
  },
  {
    id: "2",
    title: "The Transforming Power of Grace",
    speaker: "Pastor Sarah Williams",
    date: "2026-11-15",
    mediaUrl: "",
    tags: ["grace", "transformation", "redemption"],
    series: "Grace",
    description: "How the grace of Christ changes the way we live, forgive, and begin again.",
  },
  {
    id: "3",
    title: "Walking in Divine Purpose",
    speaker: "Pastor David Chen",
    date: "2026-11-08",
    mediaUrl: "",
    tags: ["purpose", "calling", "direction"],
    series: "Called",
    description: "Learning to follow God's direction one faithful step at a time.",
  },
  {
    id: "4",
    title: "Building Strong Foundations",
    speaker: "Pastor Emily Rodriguez",
    date: "2026-10-25",
    mediaUrl: "",
    tags: ["foundation", "building", "community"],
    series: "Foundations",
    description: "Why a life built on the words of Jesus stands when the storm comes.",
  },
  {
    id: "5",
    title: "The Joy of Serving Others",
    speaker: "Pastor James Thompson",
    date: "2026-10-18",
    mediaUrl: "",
    tags: ["service", "joy", "ministry"],
    series: "Sent",
    description: "Serving is not a side task of the church. It is how love becomes visible.",
  },
  {
    id: "6",
    title: "Peace in the Storm",
    speaker: "Pastor Rachel Kim",
    date: "2026-10-11",
    mediaUrl: "",
    tags: ["peace", "trials", "trust"],
    series: "Hope in Christ",
    description: "Jesus still speaks peace over the wind and the waves.",
  },
];

export const fallbackEvents: EventItem[] = [
  {
    id: "event-1",
    title: "Sunday Worship Service",
    dateTime: "2026-05-03T09:00:00.000Z",
    location: "Main Sanctuary",
    rsvpLink: "",
  },
];

export const fallbackBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "daily-devotion-hope",
    title: "Daily Devotion: Hope in Christ",
    excerpt: "A short encouragement on anchoring your heart in Christ.",
    body: "Our hope is secure in Jesus. In every season, we trust His promises.",
    featuredImage: "",
    tags: ["devotional", "hope"],
  },
];

export const fallbackGalleryAlbums: GalleryAlbum[] = [
  {
    id: "worship-2026",
    slug: "worship-together",
    title: "Worship Together",
    year: 2026,
    imageUrls: ["/worship.png", "/worship1.png", "/ban.png", "/walk.png"],
  },
  {
    id: "family-2026",
    slug: "church-family",
    title: "Church Family",
    year: 2026,
    imageUrls: ["/Follow.png", "/new.png", "/new12.png", "/event.png"],
  },
  {
    id: "community-2026",
    slug: "community-life",
    title: "Community Life",
    year: 2026,
    imageUrls: ["/offer.png", "/Dav.png", "/Contact1.png", "/Maranatha.png"],
  },
];
