import aboutImage from "../about.png";
import aliceImage from "../alice.jpg";
import bakaretaImage from "../bakareta.jpg";
import bicolImage from "../bicol.jpg";
import bonelessImage from "../boneless.webp";
import calamaresImage from "../calamares.jpg";
import canadaImage from "../canada.webp";
import cartoonImage from "../cartoon.jpg";
import chickenImage from "../chicken.jpg";
import colorblindImage from "../colorblind.jpg";
import doctorStrangerImage from "../doctorstranger.jpg";
import eleceedImage from "../eleceed.webp";
import europeImage from "../europe.avif";
import fragrantImage from "../fragrant.jpg";
import fruitsImage from "../fruits.jpg";
import godImage from "../god.png";
import grownImage from "../grown.jpg";
import japanImage from "../japan.webp";
import koreaImage from "../korea.webp";
import kpopImage from "../kpop.webp";
import letdownImage from "../letdown.jpg";
import lookismImage from "../lookism.avif";
import marvelImage from "../marvel.jpg";
import matchaImage from "../matcha.jpg";
import moneyHeistImage from "../moneyheist.jpg";
import ontheImage from "../onthe.jpg";
import partyImage from "../party.jpg";
import pickImage from "../pick.jpg";
import potatoImage from "../potato.jpg";
import qatarImage from "../qatar.jpg";
import redVelvetImage from "../redvelvet.jpg";
import rickAndMortyImage from "../rickandmorty.jpg";
import sparkImage from "../spark.webp";
import steakImage from "../steak.jpg";
import sweetImage from "../sweet.jpg";
import togImage from "../tog.jpg";
import tooLittleImage from "../toolittle.png";
import whiteGirlImage from "../whitegirl.jpg";
import windImage from "../wind.webp";
import yourLieImage from "../yourlie.jpg";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  placeholder?: boolean;
  poster?: boolean;
};

export type Swatch = {
  name: string;
  color: string;
  dark?: boolean;
};

export type CardContent =
  | { type: "list"; items: string[] }
  | { type: "gallery"; items: GalleryItem[]; note?: string }
  | { type: "swatches"; items: Swatch[] };

export type ProfileCard = {
  title: string;
  content: CardContent;
};

export const cards: ProfileCard[] = [
  {
    title: "Likes",
    content: {
      type: "list",
      items: [
        "rain",
        "sky",
        "sunset / sunrise",
        "stars",
        "tambay",
        "ukay",
        "yapping / chismis",
        "sleeping",
        "walks",
        "playing",
        "reading manhwa / manga",
        "bonding with friends miski wala may gina himo basta upod sila LMAO",
        "lowkeyyy sponty plans",
        "fitcheck! i love fits sm",
        "you.. ;)",
      ],
    },
  },
  {
    title: "Dislikes",
    content: {
      type: "list",
      items: [
        "hot places",
        "mood killers",
        "false hope (can explain in chat jst ask me)",
        "Narcissistic ppl",
        "no communication",
        "TIKALON (to an extent)",
      ],
    },
  },
  {
    title: "Hobbies",
    content: {
      type: "list",
      items: [
        "sports",
        "games",
        "reading",
        "doomscrolling",
        "sleeping agen",
        "studying (lowk)",
        "overthinking (LMAO)",
      ],
    },
  },
  {
    title: "Shows & Movies",
    content: {
      type: "gallery",
      items: [
        {
          src: marvelImage,
          alt: "AVENGERS",
          caption: "AVENGERS char basta marvel and if i feel the movie",
        },
        {
          src: rickAndMortyImage,
          alt: "Rick and Morty",
          caption: "Rick and Morty",
        },
        {
          src: aliceImage,
          alt: "Alice in Borderland",
          caption: "Alice in Borderland",
        },
        {
          src: cartoonImage,
          alt: "Cartoons!",
          caption: "Cartoons!",
          placeholder: true,
          poster: true,
        },
        {
          src: doctorStrangerImage,
          alt: "KDrama (ex. Doctor Stranger)",
          caption: "KDrama (ex. Doctor Stranger)",
          placeholder: true,
          poster: true,
        },
        {
          src: moneyHeistImage,
          alt: "Money Heist",
          caption: "Money Heist",
          placeholder: true,
          poster: true,
        },
        {
          src: grownImage,
          alt: "Grown Ups 1 & 2",
          caption: "Grown Ups 1 & 2",
          placeholder: true,
          poster: true,
        },
        {
          src: yourLieImage,
          alt: "Your lie in April :(((((((",
          caption: "Your lie in April :(((((((",
          placeholder: true,
          poster: true,
        },
      ],
      note: "in short any man lang basta i vibe with the movie / show",
    },
  },
  {
    title: "My Tracks",
    content: {
      type: "gallery",
      items: [
        {
          src: partyImage,
          alt: "currently into party songs (to hype me up typeshi)",
          caption: "currently into party songs (to hype me up typeshi)",
          placeholder: true,
        },
        {
          src: whiteGirlImage,
          alt: "white girl music (sabrina, taylor, olivia)",
          caption: "white girl music (sabrina, taylor, olivia)",
          placeholder: true,
        },
        {
          src: kpopImage,
          alt: "KPOP (twice, blackpink, newjeans, and etc..)",
          caption: "KPOP (twice, blackpink, newjeans, and etc..)",
          placeholder: true,
        },
        {
          src: tooLittleImage,
          alt: "TOO LITTLE TOO LATE - laufey (UGHH)",
          caption: "TOO LITTLE TOO LATE - laufey (UGHH)",
          placeholder: true,
        },
        {
          src: letdownImage,
          alt: "Let Down (comfort song)",
          caption: "Let Down (comfort song)",
          placeholder: true,
        },
        {
          src: aboutImage,
          alt: "About You (comfort song pt.2)",
          caption: "About You (comfort song pt.2)",
          placeholder: true,
        },
        {
          src: colorblindImage,
          alt: "colorblind (nami di tingog ko mag kanta)",
          caption: "colorblind (nami di tingog ko mag kanta)",
          placeholder: true,
        },
      ],
      note: "in short it varies man and you might have noticed sa playlist ko nga mostly sad songs? but frfr its not cuz im sad or anything i just vibe with the song frfr p.s i also love opm songs!",
    },
  },
  {
    title: "Foods",
    content: {
      type: "gallery",
      items: [
        {
          src: potatoImage,
          alt: "POTATOESSSSS",
          caption: "POTATOESSSSS",
        },
        {
          src: chickenImage,
          alt: "Chicken Tenders",
          caption: "Chicken Tenders",
        },
        {
          src: bonelessImage,
          alt: "Boneless Bangus",
          caption: "Boneless Bangus",
          placeholder: true,
        },
        {
          src: calamaresImage,
          alt: "Calamares",
          caption: "Calamares",
          placeholder: true,
        },
        {
          src: bicolImage,
          alt: "BICOL EXPRESS",
          caption: "BICOL EXPRESS",
          placeholder: true,
        },
        {
          src: bakaretaImage,
          alt: "Bakareta",
          caption: "Bakareta",
          placeholder: true,
        },
        {
          src: steakImage,
          alt: "STEAKKKK",
          caption: "STEAKKKK",
          placeholder: true,
        },
        {
          src: redVelvetImage,
          alt: "Red Velvet Cake",
          caption: "Red Velvet Cake",
          placeholder: true,
        },
        {
          src: matchaImage,
          alt: "MATCHAAAAA",
          caption: "MATCHAAAAA",
          placeholder: true,
        },
        {
          src: fruitsImage,
          alt: "Fruits + veggies <3",
          caption: "Fruits + veggies <3",
          placeholder: true,
        },
      ],
      note: "in short im not picky same simo! although when it comes to fish if damo bukog ma duwa2 ko HAHAHA",
    },
  },
  {
    title: "Places",
    content: {
      type: "gallery",
      items: [
        {
          src: japanImage,
          alt: "Japan (dream ko gid di mag go)",
          caption: "Japan (dream ko gid di mag go)",
          placeholder: true,
        },
        {
          src: koreaImage,
          alt: "Korea (self explanatory)",
          caption: "Korea (self explanatory)",
          placeholder: true,
        },
        {
          src: europeImage,
          alt: "Europe (i love their style)",
          caption: "Europe (i love their style)",
          placeholder: true,
        },
        {
          src: qatarImage,
          alt: "Qatar (i rly wanna go there agen)",
          caption: "Qatar (i rly wanna go there agen)",
          placeholder: true,
        },
        {
          src: canadaImage,
          alt: "Canada",
          caption: "Canada",
          placeholder: true,
        },
      ],
    },
  },
  {
    title: "Fun Facts",
    content: {
      type: "list",
      items: [
        "i can function with no sleep",
        "i almost went to TUP for college but sang gin hambalan ko si mama na ma kalbo ko gin cancel ya LMAOOOO (rotc)",
        "youngest 4th year in lasalle rn",
        "2 years old nag skwela nako because i rly wanted to join my brother sa tricycle niya to school LMFAO",
        "i don't study more like i skim an hour or mins before quizzes / exam",
      ],
    },
  },
  {
    title: "Manhwa!",
    content: {
      type: "gallery",
      items: [
        {
          src: lookismImage,
          alt: "Lookism",
          caption: "Lookism",
          placeholder: true,
          poster: true,
        },
        {
          src: togImage,
          alt: "Tower of God",
          caption: "Tower of God",
          placeholder: true,
          poster: true,
        },
        {
          src: godImage,
          alt: "God of Highschool",
          caption: "God of Highschool",
          placeholder: true,
          poster: true,
        },
        {
          src: eleceedImage,
          alt: "Eleceed",
          caption: "Eleceed",
          placeholder: true,
          poster: true,
        },
        {
          src: pickImage,
          alt: "Pick Me Up!",
          caption: "Pick Me Up!",
          placeholder: true,
          poster: true,
        },
        {
          src: fragrantImage,
          alt: "Fragrant Flower Blooms with Dignity",
          caption: "Fragrant Flower Blooms with Dignity",
          placeholder: true,
          poster: true,
        },
        {
          src: sparkImage,
          alt: "The Spark in your Eyes (highly recommended)",
          caption: "The Spark in your Eyes (highly recommended)",
          placeholder: true,
          poster: true,
        },
        {
          src: windImage,
          alt: "WindBreaker",
          caption: "WindBreaker",
          placeholder: true,
          poster: true,
        },
        {
          src: ontheImage,
          alt: "On the Way to Meet Mom",
          caption: "On the Way to Meet Mom",
          placeholder: true,
          poster: true,
        },
        {
          src: sweetImage,
          alt: "Sweet Home",
          caption: "Sweet Home",
          placeholder: true,
          poster: true,
        },
      ],
      note: "in short, i read a lot action, murim, fantasy, and reincarnation. but im open to other genres as well such as horror and romance.",
    },
  },
  {
    title: "Color",
    content: {
      type: "swatches",
      items: [
        { name: "Lilac", color: "#C8B6E2" },
        { name: "Blue", color: "#9DC3E6" },
        { name: "Pink", color: "#F2B5D4" },
        { name: "Black", color: "#24212A", dark: true },
        { name: "White", color: "#FFFFFF" },
        { name: "Beige", color: "#E5D3B3" },
        {
          name: "PASTEL COLORS",
          color: "linear-gradient(135deg,#D8C8EE,#B8DDF2,#F5C4D8,#F6E7A8)",
        },
      ],
    },
  },
];
