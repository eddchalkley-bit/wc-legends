import { useState, useRef, useEffect } from "react";

// ─── FORMATIONS ──────────────────────────────────────────────────────────────
const FORMATIONS = {
  "4-3-3": {
    label: "4-3-3",
    slots: [
      { label: "GK",  eligible: ["GK"],              xy: { x:50, y:87 } },
      { label: "LB",  eligible: ["LB"],              xy: { x:16, y:68 } },
      { label: "CB",  eligible: ["CB"],              xy: { x:36, y:68 } },
      { label: "CB",  eligible: ["CB"],              xy: { x:64, y:68 } },
      { label: "RB",  eligible: ["RB"],              xy: { x:84, y:68 } },
      { label: "CM",  eligible: ["CM","AM","DM"],    xy: { x:22, y:46 } },
      { label: "CM",  eligible: ["CM","AM","DM"],    xy: { x:50, y:44 } },
      { label: "CM",  eligible: ["CM","AM","DM"],    xy: { x:78, y:46 } },
      { label: "LW",  eligible: ["LW","LB"],         xy: { x:16, y:20 } },
      { label: "ST",  eligible: ["ST","CF"],         xy: { x:50, y:13 } },
      { label: "RW",  eligible: ["RW","RB"],         xy: { x:84, y:20 } },
    ],
  },
  "4-4-2": {
    label: "4-4-2",
    slots: [
      { label: "GK",  eligible: ["GK"],                xy: { x:50, y:87 } },
      { label: "LB",  eligible: ["LB"],                xy: { x:16, y:68 } },
      { label: "CB",  eligible: ["CB"],                xy: { x:36, y:68 } },
      { label: "CB",  eligible: ["CB"],                xy: { x:64, y:68 } },
      { label: "RB",  eligible: ["RB"],                xy: { x:84, y:68 } },
      { label: "LM",  eligible: ["LW","LB","CM"],      xy: { x:14, y:46 } },
      { label: "CM",  eligible: ["CM","AM","DM"],      xy: { x:38, y:46 } },
      { label: "CM",  eligible: ["CM","AM","DM"],      xy: { x:62, y:46 } },
      { label: "RM",  eligible: ["RW","RB","CM"],      xy: { x:86, y:46 } },
      { label: "ST",  eligible: ["ST","CF","LW","RW"], xy: { x:34, y:16 } },
      { label: "ST",  eligible: ["ST","CF","LW","RW"], xy: { x:66, y:16 } },
    ],
  },
  "4-2-3-1": {
    label: "4-2-3-1",
    slots: [
      { label: "GK",  eligible: ["GK"],           xy: { x:50, y:87 } },
      { label: "LB",  eligible: ["LB"],           xy: { x:16, y:68 } },
      { label: "CB",  eligible: ["CB"],           xy: { x:36, y:68 } },
      { label: "CB",  eligible: ["CB"],           xy: { x:64, y:68 } },
      { label: "RB",  eligible: ["RB"],           xy: { x:84, y:68 } },
      { label: "DM",  eligible: ["CM","DM"],      xy: { x:34, y:52 } },
      { label: "DM",  eligible: ["CM","DM"],      xy: { x:66, y:52 } },
      { label: "LW",  eligible: ["LW","LB","AM"], xy: { x:16, y:32 } },
      { label: "AM",  eligible: ["AM","CM"],      xy: { x:50, y:30 } },
      { label: "RW",  eligible: ["RW","RB","AM"], xy: { x:84, y:32 } },
      { label: "ST",  eligible: ["ST","CF"],      xy: { x:50, y:13 } },
    ],
  },
  "3-5-2": {
    label: "3-5-2",
    slots: [
      { label: "GK",  eligible: ["GK"],          xy: { x:50, y:87 } },
      { label: "CB",  eligible: ["CB"],          xy: { x:24, y:70 } },
      { label: "CB",  eligible: ["CB"],          xy: { x:50, y:70 } },
      { label: "CB",  eligible: ["CB"],          xy: { x:76, y:70 } },
      { label: "LWB", eligible: ["LB","LW"],     xy: { x:10, y:50 } },
      { label: "CM",  eligible: ["CM","AM","DM"],xy: { x:30, y:48 } },
      { label: "CM",  eligible: ["CM","AM","DM"],xy: { x:50, y:46 } },
      { label: "CM",  eligible: ["CM","AM","DM"],xy: { x:70, y:48 } },
      { label: "RWB", eligible: ["RB","RW"],     xy: { x:90, y:50 } },
      { label: "ST",  eligible: ["ST","CF"],     xy: { x:34, y:16 } },
      { label: "ST",  eligible: ["ST","CF"],     xy: { x:66, y:16 } },
    ],
  },
  "4-5-1": {
    label: "4-5-1",
    slots: [
      { label: "GK",  eligible: ["GK"],          xy: { x:50, y:87 } },
      { label: "LB",  eligible: ["LB"],          xy: { x:16, y:68 } },
      { label: "CB",  eligible: ["CB"],          xy: { x:36, y:68 } },
      { label: "CB",  eligible: ["CB"],          xy: { x:64, y:68 } },
      { label: "RB",  eligible: ["RB"],          xy: { x:84, y:68 } },
      { label: "LM",  eligible: ["LW","LB","CM"],xy: { x:10, y:46 } },
      { label: "CM",  eligible: ["CM","AM","DM"],xy: { x:28, y:44 } },
      { label: "CM",  eligible: ["CM","AM","DM"],xy: { x:50, y:42 } },
      { label: "CM",  eligible: ["CM","AM","DM"],xy: { x:72, y:44 } },
      { label: "RM",  eligible: ["RW","RB","CM"],xy: { x:90, y:46 } },
      { label: "ST",  eligible: ["ST","CF"],     xy: { x:50, y:14 } },
    ],
  },
};

function getSlotDefs(formationKey) {
  return FORMATIONS[formationKey]?.slots || FORMATIONS["4-3-3"].slots;
}// ─── WORLD CUP SQUADS DATABASE ───────────────────────────────────────────────
const WC_SQUADS = [
  { nation: "Brazil", year: 1958, result: "🏆 Champions", ovr: 95, players: [
    { name: "Gilmar", pos: "GK", ovr: 88 }, { name: "De Sordi", pos: "RB", ovr: 80 },
    { name: "Bellini", pos: "CB", ovr: 85 }, { name: "Orlando", pos: "CB", ovr: 82 },
    { name: "Nilton Santos", pos: "LB", ovr: 90 }, { name: "Zito", pos: "CM", ovr: 85 },
    { name: "Didi", pos: "CM", ovr: 90 }, { name: "Garrincha", pos: "RW", ovr: 97 },
    { name: "Pelé", pos: "ST", ovr: 99 }, { name: "Vavá", pos: "ST", ovr: 88 },
    { name: "Zagallo", pos: "LW", ovr: 85 }, { name: "Mazzola", pos: "ST", ovr: 80 },
    { name: "Djalma Santos", pos: "RB", ovr: 87 }, { name: "Zózimo", pos: "CB", ovr: 80 },
  ]},
  { nation: "Brazil", year: 1962, result: "🏆 Champions", ovr: 94, players: [
    { name: "Gilmar", pos: "GK", ovr: 88 }, { name: "Djalma Santos", pos: "RB", ovr: 87 },
    { name: "Mauro", pos: "CB", ovr: 84 }, { name: "Zózimo", pos: "CB", ovr: 81 },
    { name: "Nilton Santos", pos: "LB", ovr: 88 }, { name: "Zito", pos: "CM", ovr: 85 },
    { name: "Didi", pos: "CM", ovr: 88 }, { name: "Garrincha", pos: "RW", ovr: 97 },
    { name: "Vavá", pos: "ST", ovr: 86 }, { name: "Amarildo", pos: "ST", ovr: 87 },
    { name: "Zagallo", pos: "LW", ovr: 84 }, { name: "Pelé", pos: "ST", ovr: 99 },
    { name: "Mengálvio", pos: "CM", ovr: 80 },
  ]},
  { nation: "Brazil", year: 1970, result: "🏆 Champions", ovr: 98, players: [
    { name: "Félix", pos: "GK", ovr: 85 }, { name: "Carlos Alberto", pos: "RB", ovr: 92 },
    { name: "Brito", pos: "CB", ovr: 83 }, { name: "Piazza", pos: "CB", ovr: 82 },
    { name: "Everaldo", pos: "LB", ovr: 83 }, { name: "Clodoaldo", pos: "CM", ovr: 86 },
    { name: "Gérson", pos: "CM", ovr: 91 }, { name: "Jairzinho", pos: "RW", ovr: 93 },
    { name: "Pelé", pos: "ST", ovr: 99 }, { name: "Tostão", pos: "ST", ovr: 91 },
    { name: "Rivelino", pos: "LW", ovr: 92 }, { name: "Paulo César", pos: "LW", ovr: 83 },
    { name: "Edu", pos: "ST", ovr: 80 }, { name: "Leão", pos: "GK", ovr: 82 },
  ]},
  { nation: "Brazil", year: 1982, result: "QF", ovr: 91, players: [
    { name: "Waldir Peres", pos: "GK", ovr: 83 }, { name: "Leandro", pos: "RB", ovr: 84 },
    { name: "Oscar", pos: "CB", ovr: 83 }, { name: "Luizinho", pos: "CB", ovr: 81 },
    { name: "Júnior", pos: "LB", ovr: 87 }, { name: "Falcão", pos: "CM", ovr: 94 },
    { name: "Cerezo", pos: "CM", ovr: 88 }, { name: "Sócrates", pos: "CM", ovr: 93 },
    { name: "Zico", pos: "AM", ovr: 96 }, { name: "Serginho", pos: "LW", ovr: 80 },
    { name: "Éder", pos: "LW", ovr: 85 }, { name: "Roberto Dinamite", pos: "ST", ovr: 82 },
  ]},
  { nation: "Brazil", year: 1994, result: "🏆 Champions", ovr: 93, players: [
    { name: "Taffarel", pos: "GK", ovr: 87 }, { name: "Cafu", pos: "RB", ovr: 91 },
    { name: "Aldair", pos: "CB", ovr: 86 }, { name: "Marcio Santos", pos: "CB", ovr: 84 },
    { name: "Branco", pos: "LB", ovr: 84 }, { name: "Mauro Silva", pos: "CM", ovr: 82 },
    { name: "Mazinho", pos: "CM", ovr: 82 }, { name: "Zinho", pos: "AM", ovr: 86 },
    { name: "Bebeto", pos: "ST", ovr: 92 }, { name: "Romário", pos: "ST", ovr: 96 },
    { name: "Leonardo", pos: "LB", ovr: 85 }, { name: "Rai", pos: "AM", ovr: 84 },
    { name: "Ronaldo", pos: "ST", ovr: 91 },
  ]},
  { nation: "Brazil", year: 1998, result: "Final", ovr: 92, players: [
    { name: "Taffarel", pos: "GK", ovr: 86 }, { name: "Cafu", pos: "RB", ovr: 92 },
    { name: "Aldair", pos: "CB", ovr: 85 }, { name: "Junior Baiano", pos: "CB", ovr: 82 },
    { name: "Roberto Carlos", pos: "LB", ovr: 93 }, { name: "César Sampaio", pos: "CM", ovr: 81 },
    { name: "Dunga", pos: "CM", ovr: 83 }, { name: "Rivaldo", pos: "AM", ovr: 93 },
    { name: "Ronaldo", pos: "ST", ovr: 97 }, { name: "Bebeto", pos: "ST", ovr: 89 },
    { name: "Denilson", pos: "LW", ovr: 82 }, { name: "Émerson", pos: "CM", ovr: 83 },
    { name: "Leonardo", pos: "LB", ovr: 84 }, { name: "Ronaldinho", pos: "AM", ovr: 87 },
  ]},
  { nation: "Brazil", year: 2002, result: "🏆 Champions", ovr: 96, players: [
    { name: "Marcos", pos: "GK", ovr: 85 }, { name: "Cafu", pos: "RB", ovr: 91 },
    { name: "Lúcio", pos: "CB", ovr: 88 }, { name: "Roque Júnior", pos: "CB", ovr: 83 },
    { name: "Roberto Carlos", pos: "LB", ovr: 92 }, { name: "Gilberto Silva", pos: "CM", ovr: 86 },
    { name: "Kléberson", pos: "CM", ovr: 81 }, { name: "Ronaldinho", pos: "AM", ovr: 93 },
    { name: "Rivaldo", pos: "AM", ovr: 92 }, { name: "Ronaldo", pos: "ST", ovr: 98 },
    { name: "Edilson", pos: "RW", ovr: 80 }, { name: "Denílson", pos: "LW", ovr: 81 },
    { name: "Juninho", pos: "CM", ovr: 85 },
  ]},
  { nation: "Brazil", year: 2006, result: "QF", ovr: 91, players: [
    { name: "Dida", pos: "GK", ovr: 86 }, { name: "Cafu", pos: "RB", ovr: 88 },
    { name: "Lúcio", pos: "CB", ovr: 88 }, { name: "Juan", pos: "CB", ovr: 83 },
    { name: "Roberto Carlos", pos: "LB", ovr: 89 }, { name: "Emerson", pos: "CM", ovr: 83 },
    { name: "Ze Roberto", pos: "CM", ovr: 83 }, { name: "Ronaldinho", pos: "AM", ovr: 95 },
    { name: "Kaká", pos: "AM", ovr: 93 }, { name: "Adriano", pos: "ST", ovr: 87 },
    { name: "Ronaldo", pos: "ST", ovr: 93 }, { name: "Juninho", pos: "CM", ovr: 84 },
    { name: "Robinho", pos: "LW", ovr: 84 }, { name: "Fred", pos: "ST", ovr: 80 },
  ]},
  { nation: "Brazil", year: 2014, result: "4th", ovr: 87, players: [
    { name: "Júlio César", pos: "GK", ovr: 84 }, { name: "Dani Alves", pos: "RB", ovr: 88 },
    { name: "Thiago Silva", pos: "CB", ovr: 91 }, { name: "David Luiz", pos: "CB", ovr: 87 },
    { name: "Marcelo", pos: "LB", ovr: 89 }, { name: "Luiz Gustavo", pos: "CM", ovr: 82 },
    { name: "Paulinho", pos: "CM", ovr: 81 }, { name: "Oscar", pos: "AM", ovr: 85 },
    { name: "Neymar", pos: "LW", ovr: 93 }, { name: "Hulk", pos: "LW", ovr: 83 },
    { name: "Fred", pos: "ST", ovr: 80 }, { name: "Fernandinho", pos: "CM", ovr: 84 },
    { name: "Willian", pos: "RW", ovr: 83 }, { name: "Jo", pos: "ST", ovr: 79 },
  ]},
  { nation: "W. Germany", year: 1954, result: "🏆 Champions", ovr: 92, players: [
    { name: "Toni Turek", pos: "GK", ovr: 88 }, { name: "Fritz Laband", pos: "RB", ovr: 78 },
    { name: "Liebrich", pos: "CB", ovr: 83 }, { name: "Kohlmeyer", pos: "LB", ovr: 80 },
    { name: "Horst Eckel", pos: "CM", ovr: 81 }, { name: "Fritz Walter", pos: "CM", ovr: 93 },
    { name: "Ottmar Walter", pos: "ST", ovr: 87 }, { name: "Helmut Rahn", pos: "RW", ovr: 90 },
    { name: "Morlock", pos: "ST", ovr: 83 }, { name: "Hans Schäfer", pos: "LW", ovr: 84 },
    { name: "Bauer", pos: "CB", ovr: 79 },
  ]},
  { nation: "W. Germany", year: 1966, result: "Final", ovr: 89, players: [
    { name: "Sepp Maier", pos: "GK", ovr: 90 }, { name: "Hottges", pos: "RB", ovr: 79 },
    { name: "Schulz", pos: "CB", ovr: 82 }, { name: "Weber", pos: "CB", ovr: 81 },
    { name: "Schnellinger", pos: "LB", ovr: 83 }, { name: "Beckenbauer", pos: "CB", ovr: 96 },
    { name: "Haller", pos: "AM", ovr: 84 }, { name: "Overath", pos: "CM", ovr: 87 },
    { name: "Seeler", pos: "ST", ovr: 88 }, { name: "Held", pos: "LW", ovr: 80 },
    { name: "Emmerich", pos: "LW", ovr: 82 }, { name: "Tilkowski", pos: "GK", ovr: 83 },
  ]},
  { nation: "W. Germany", year: 1974, result: "🏆 Champions", ovr: 95, players: [
    { name: "Sepp Maier", pos: "GK", ovr: 91 }, { name: "Vogts", pos: "RB", ovr: 87 },
    { name: "Schwarzenbeck", pos: "CB", ovr: 84 }, { name: "Breitner", pos: "LB", ovr: 88 },
    { name: "Beckenbauer", pos: "CB", ovr: 97 }, { name: "Overath", pos: "CM", ovr: 88 },
    { name: "Bonhof", pos: "CM", ovr: 83 }, { name: "Grabowski", pos: "RW", ovr: 84 },
    { name: "Müller", pos: "ST", ovr: 97 }, { name: "Hoeness", pos: "ST", ovr: 84 },
    { name: "Heynckes", pos: "LW", ovr: 82 }, { name: "Wimmer", pos: "CM", ovr: 80 },
  ]},
  { nation: "W. Germany", year: 1982, result: "Final", ovr: 90, players: [
    { name: "Schumacher", pos: "GK", ovr: 86 }, { name: "Kaltz", pos: "RB", ovr: 83 },
    { name: "Förster", pos: "CB", ovr: 84 }, { name: "Stielike", pos: "CB", ovr: 85 },
    { name: "Briegel", pos: "LB", ovr: 83 }, { name: "Dremmler", pos: "CM", ovr: 80 },
    { name: "Breitner", pos: "CM", ovr: 87 }, { name: "Rummenigge", pos: "ST", ovr: 93 },
    { name: "Klaus Fischer", pos: "ST", ovr: 84 }, { name: "Littbarski", pos: "RW", ovr: 85 },
    { name: "Hrubesch", pos: "ST", ovr: 83 }, { name: "Magath", pos: "CM", ovr: 82 },
  ]},
  { nation: "W. Germany", year: 1986, result: "Final", ovr: 90, players: [
    { name: "Schumacher", pos: "GK", ovr: 85 }, { name: "Berthold", pos: "RB", ovr: 82 },
    { name: "Förster", pos: "CB", ovr: 83 }, { name: "Jakobs", pos: "LB", ovr: 80 },
    { name: "Matthäus", pos: "CM", ovr: 93 }, { name: "Magath", pos: "CM", ovr: 81 },
    { name: "Rummenigge", pos: "ST", ovr: 90 }, { name: "Allofs", pos: "ST", ovr: 83 },
    { name: "Littbarski", pos: "RW", ovr: 85 }, { name: "Völler", pos: "ST", ovr: 87 },
    { name: "Brehme", pos: "LB", ovr: 87 },
  ]},
  { nation: "W. Germany", year: 1990, result: "🏆 Champions", ovr: 93, players: [
    { name: "Bodo Illgner", pos: "GK", ovr: 85 }, { name: "Berthold", pos: "RB", ovr: 83 },
    { name: "Kohler", pos: "CB", ovr: 87 }, { name: "Augenthaler", pos: "CB", ovr: 84 },
    { name: "Brehme", pos: "LB", ovr: 90 }, { name: "Matthäus", pos: "CM", ovr: 95 },
    { name: "Häßler", pos: "CM", ovr: 84 }, { name: "Thon", pos: "CM", ovr: 83 },
    { name: "Völler", pos: "ST", ovr: 88 }, { name: "Klinsmann", pos: "ST", ovr: 89 },
    { name: "Littbarski", pos: "RW", ovr: 84 }, { name: "Buchwald", pos: "CB", ovr: 83 },
  ]},
  { nation: "Germany", year: 2002, result: "Final", ovr: 88, players: [
    { name: "Oliver Kahn", pos: "GK", ovr: 93 }, { name: "Frings", pos: "CM", ovr: 83 },
    { name: "Ramelow", pos: "CB", ovr: 83 }, { name: "Linke", pos: "CB", ovr: 83 },
    { name: "Metzelder", pos: "CB", ovr: 81 }, { name: "Schneider", pos: "RW", ovr: 82 },
    { name: "Ballack", pos: "AM", ovr: 92 }, { name: "Klose", pos: "ST", ovr: 88 },
    { name: "Bierhoff", pos: "ST", ovr: 82 }, { name: "Neuville", pos: "ST", ovr: 81 },
    { name: "Bode", pos: "LW", ovr: 80 }, { name: "Jancker", pos: "ST", ovr: 80 },
  ]},
  { nation: "Germany", year: 2006, result: "3rd", ovr: 89, players: [
    { name: "Jens Lehmann", pos: "GK", ovr: 87 }, { name: "Friedrich", pos: "RB", ovr: 82 },
    { name: "Mertesacker", pos: "CB", ovr: 84 }, { name: "Metzelder", pos: "CB", ovr: 82 },
    { name: "Lahm", pos: "LB", ovr: 91 }, { name: "Schweinsteiger", pos: "CM", ovr: 87 },
    { name: "Frings", pos: "CM", ovr: 83 }, { name: "Odonkor", pos: "RW", ovr: 79 },
    { name: "Ballack", pos: "AM", ovr: 92 }, { name: "Klose", pos: "ST", ovr: 89 },
    { name: "Podolski", pos: "LW", ovr: 86 }, { name: "Neuville", pos: "ST", ovr: 80 },
  ]},
  { nation: "Germany", year: 2010, result: "3rd", ovr: 90, players: [
    { name: "Manuel Neuer", pos: "GK", ovr: 90 }, { name: "Lahm", pos: "RB", ovr: 92 },
    { name: "Mertesacker", pos: "CB", ovr: 85 }, { name: "Boateng", pos: "CB", ovr: 87 },
    { name: "Badstuber", pos: "CB", ovr: 82 }, { name: "Schweinsteiger", pos: "CM", ovr: 90 },
    { name: "Khedira", pos: "CM", ovr: 86 }, { name: "Müller", pos: "AM", ovr: 90 },
    { name: "Özil", pos: "AM", ovr: 90 }, { name: "Klose", pos: "ST", ovr: 88 },
    { name: "Podolski", pos: "LW", ovr: 85 }, { name: "Gomez", pos: "ST", ovr: 83 },
  ]},
  { nation: "Germany", year: 2014, result: "🏆 Champions", ovr: 95, players: [
    { name: "Manuel Neuer", pos: "GK", ovr: 94 }, { name: "Lahm", pos: "RB", ovr: 92 },
    { name: "Mertesacker", pos: "CB", ovr: 85 }, { name: "Boateng", pos: "CB", ovr: 88 },
    { name: "Hummels", pos: "CB", ovr: 89 }, { name: "Schweinsteiger", pos: "CM", ovr: 90 },
    { name: "Khedira", pos: "CM", ovr: 87 }, { name: "Müller", pos: "AM", ovr: 92 },
    { name: "Özil", pos: "AM", ovr: 89 }, { name: "Klose", pos: "ST", ovr: 88 },
    { name: "Götze", pos: "AM", ovr: 87 }, { name: "Kroos", pos: "CM", ovr: 90 },
    { name: "Draxler", pos: "LW", ovr: 83 }, { name: "Schürrle", pos: "LW", ovr: 83 },
  ]},
  { nation: "Argentina", year: 1978, result: "🏆 Champions", ovr: 91, players: [
    { name: "Fillol", pos: "GK", ovr: 88 }, { name: "Olguín", pos: "RB", ovr: 81 },
    { name: "Galván", pos: "CB", ovr: 82 }, { name: "Passarella", pos: "CB", ovr: 90 },
    { name: "Tarantini", pos: "LB", ovr: 80 }, { name: "Ardiles", pos: "CM", ovr: 88 },
    { name: "Gallego", pos: "CM", ovr: 81 }, { name: "Kempes", pos: "ST", ovr: 92 },
    { name: "Bertoni", pos: "RW", ovr: 81 }, { name: "Luque", pos: "ST", ovr: 82 },
    { name: "Ortiz", pos: "LW", ovr: 80 }, { name: "Larrosa", pos: "CM", ovr: 79 },
  ]},
  { nation: "Argentina", year: 1986, result: "🏆 Champions", ovr: 96, players: [
    { name: "Pumpido", pos: "GK", ovr: 84 }, { name: "Cuciuffo", pos: "RB", ovr: 79 },
    { name: "Ruggeri", pos: "CB", ovr: 84 }, { name: "Brown", pos: "CB", ovr: 81 },
    { name: "Olarticoechea", pos: "LB", ovr: 80 }, { name: "Burruchaga", pos: "CM", ovr: 86 },
    { name: "Batista", pos: "CM", ovr: 81 }, { name: "Enrique", pos: "CM", ovr: 80 },
    { name: "Valdano", pos: "ST", ovr: 85 }, { name: "Maradona", pos: "AM", ovr: 99 },
    { name: "Caniggia", pos: "ST", ovr: 86 }, { name: "Giusti", pos: "CM", ovr: 79 },
  ]},
  { nation: "Argentina", year: 1990, result: "Final", ovr: 89, players: [
    { name: "Goycochea", pos: "GK", ovr: 85 }, { name: "Simón", pos: "RB", ovr: 79 },
    { name: "Ruggeri", pos: "CB", ovr: 83 }, { name: "Serrizuela", pos: "LB", ovr: 79 },
    { name: "Monzón", pos: "CB", ovr: 80 }, { name: "Troglio", pos: "CM", ovr: 79 },
    { name: "Basualdo", pos: "CM", ovr: 79 }, { name: "Maradona", pos: "AM", ovr: 96 },
    { name: "Caniggia", pos: "ST", ovr: 88 }, { name: "Dezotti", pos: "ST", ovr: 79 },
    { name: "Burruchaga", pos: "CM", ovr: 84 },
  ]},
  { nation: "Argentina", year: 2006, result: "QF", ovr: 90, players: [
    { name: "Abbondanzieri", pos: "GK", ovr: 84 }, { name: "Coloccini", pos: "CB", ovr: 83 },
    { name: "Ayala", pos: "CB", ovr: 85 }, { name: "Heinze", pos: "LB", ovr: 85 },
    { name: "Sorin", pos: "LB", ovr: 83 }, { name: "Mascherano", pos: "CM", ovr: 88 },
    { name: "Cambiasso", pos: "CM", ovr: 86 }, { name: "Riquelme", pos: "AM", ovr: 91 },
    { name: "Messi", pos: "LW", ovr: 89 }, { name: "Crespo", pos: "ST", ovr: 86 },
    { name: "Tevez", pos: "ST", ovr: 87 }, { name: "Zanetti", pos: "RB", ovr: 87 },
  ]},
  { nation: "Argentina", year: 2014, result: "Final", ovr: 93, players: [
    { name: "Romero", pos: "GK", ovr: 84 }, { name: "Zabaleta", pos: "RB", ovr: 85 },
    { name: "Demichelis", pos: "CB", ovr: 82 }, { name: "Garay", pos: "CB", ovr: 84 },
    { name: "Rojo", pos: "LB", ovr: 82 }, { name: "Mascherano", pos: "CM", ovr: 89 },
    { name: "Biglia", pos: "CM", ovr: 82 }, { name: "Di María", pos: "RW", ovr: 89 },
    { name: "Messi", pos: "AM", ovr: 98 }, { name: "Higuaín", pos: "ST", ovr: 86 },
    { name: "Agüero", pos: "ST", ovr: 90 }, { name: "Tevez", pos: "ST", ovr: 86 },
    { name: "Lavezzi", pos: "LW", ovr: 83 },
  ]},
  { nation: "Argentina", year: 2022, result: "🏆 Champions", ovr: 95, players: [
    { name: "Emiliano Martínez", pos: "GK", ovr: 89 }, { name: "Molina", pos: "RB", ovr: 84 },
    { name: "Romero", pos: "CB", ovr: 87 }, { name: "Otamendi", pos: "CB", ovr: 85 },
    { name: "Acuña", pos: "LB", ovr: 83 }, { name: "De Paul", pos: "CM", ovr: 86 },
    { name: "Enzo Fernández", pos: "CM", ovr: 86 }, { name: "Mac Allister", pos: "CM", ovr: 85 },
    { name: "Di María", pos: "RW", ovr: 87 }, { name: "Messi", pos: "AM", ovr: 99 },
    { name: "Lautaro Martínez", pos: "ST", ovr: 89 }, { name: "Álvarez", pos: "ST", ovr: 84 },
    { name: "Dybala", pos: "AM", ovr: 87 }, { name: "Tagliafico", pos: "LB", ovr: 81 },
  ]},
  { nation: "Italy", year: 1970, result: "Final", ovr: 90, players: [
    { name: "Albertosi", pos: "GK", ovr: 85 }, { name: "Burgnich", pos: "RB", ovr: 84 },
    { name: "Facchetti", pos: "LB", ovr: 91 }, { name: "Rosato", pos: "CB", ovr: 82 },
    { name: "Cera", pos: "CB", ovr: 81 }, { name: "Mazzola", pos: "AM", ovr: 89 },
    { name: "Rivera", pos: "AM", ovr: 91 }, { name: "De Sisti", pos: "CM", ovr: 82 },
    { name: "Boninsegna", pos: "ST", ovr: 85 }, { name: "Riva", pos: "ST", ovr: 91 },
    { name: "Domenghini", pos: "RW", ovr: 82 },
  ]},
  { nation: "Italy", year: 1982, result: "🏆 Champions", ovr: 93, players: [
    { name: "Zoff", pos: "GK", ovr: 93 }, { name: "Gentile", pos: "RB", ovr: 84 },
    { name: "Scirea", pos: "CB", ovr: 91 }, { name: "Collovati", pos: "CB", ovr: 83 },
    { name: "Cabrini", pos: "LB", ovr: 86 }, { name: "Antognoni", pos: "CM", ovr: 87 },
    { name: "Tardelli", pos: "CM", ovr: 87 }, { name: "Oriali", pos: "CM", ovr: 80 },
    { name: "Conti", pos: "RW", ovr: 83 }, { name: "Rossi", pos: "ST", ovr: 93 },
    { name: "Graziani", pos: "ST", ovr: 81 }, { name: "Bergomi", pos: "CB", ovr: 84 },
  ]},
  { nation: "Italy", year: 1990, result: "3rd", ovr: 89, players: [
    { name: "Zenga", pos: "GK", ovr: 88 }, { name: "Bergomi", pos: "CB", ovr: 86 },
    { name: "Baresi", pos: "CB", ovr: 95 }, { name: "Maldini", pos: "LB", ovr: 94 },
    { name: "De Agostini", pos: "RB", ovr: 80 }, { name: "Ancelotti", pos: "CM", ovr: 86 },
    { name: "De Napoli", pos: "CM", ovr: 81 }, { name: "Donadoni", pos: "CM", ovr: 83 },
    { name: "Roberto Baggio", pos: "AM", ovr: 92 }, { name: "Schillaci", pos: "ST", ovr: 88 },
    { name: "Vialli", pos: "ST", ovr: 85 }, { name: "Mancini", pos: "AM", ovr: 83 },
  ]},
  { nation: "Italy", year: 1994, result: "Final", ovr: 90, players: [
    { name: "Pagliuca", pos: "GK", ovr: 85 }, { name: "Tassotti", pos: "RB", ovr: 83 },
    { name: "Costacurta", pos: "CB", ovr: 88 }, { name: "Baresi", pos: "CB", ovr: 94 },
    { name: "Maldini", pos: "LB", ovr: 94 }, { name: "Albertini", pos: "CM", ovr: 85 },
    { name: "Dino Baggio", pos: "CM", ovr: 83 }, { name: "Donadoni", pos: "CM", ovr: 81 },
    { name: "Roberto Baggio", pos: "AM", ovr: 94 }, { name: "Signori", pos: "ST", ovr: 84 },
    { name: "Casiraghi", pos: "ST", ovr: 80 },
  ]},
  { nation: "Italy", year: 2006, result: "🏆 Champions", ovr: 93, players: [
    { name: "Buffon", pos: "GK", ovr: 93 }, { name: "Zambrotta", pos: "RB", ovr: 87 },
    { name: "Cannavaro", pos: "CB", ovr: 93 }, { name: "Materazzi", pos: "CB", ovr: 83 },
    { name: "Grosso", pos: "LB", ovr: 82 }, { name: "Gattuso", pos: "CM", ovr: 87 },
    { name: "Pirlo", pos: "CM", ovr: 91 }, { name: "Camoranesi", pos: "RW", ovr: 82 },
    { name: "Totti", pos: "AM", ovr: 90 }, { name: "Toni", pos: "ST", ovr: 86 },
    { name: "Del Piero", pos: "ST", ovr: 89 }, { name: "Perrotta", pos: "CM", ovr: 80 },
    { name: "Inzaghi", pos: "ST", ovr: 84 },
  ]},
  { nation: "France", year: 1958, result: "3rd", ovr: 88, players: [
    { name: "Remetter", pos: "GK", ovr: 81 }, { name: "Kaelbel", pos: "RB", ovr: 78 },
    { name: "Jonquet", pos: "CB", ovr: 82 }, { name: "Lerond", pos: "CB", ovr: 79 },
    { name: "Zitouni", pos: "LB", ovr: 79 }, { name: "Penverne", pos: "CM", ovr: 80 },
    { name: "Wisnieski", pos: "CM", ovr: 79 }, { name: "Kopa", pos: "AM", ovr: 93 },
    { name: "Fontaine", pos: "ST", ovr: 94 }, { name: "Douis", pos: "ST", ovr: 80 },
    { name: "Vincent", pos: "LW", ovr: 79 },
  ]},
  { nation: "France", year: 1986, result: "3rd", ovr: 90, players: [
    { name: "Bats", pos: "GK", ovr: 83 }, { name: "Amoros", pos: "RB", ovr: 83 },
    { name: "Battiston", pos: "CB", ovr: 84 }, { name: "Bossis", pos: "CB", ovr: 83 },
    { name: "Ayache", pos: "LB", ovr: 79 }, { name: "Platini", pos: "AM", ovr: 96 },
    { name: "Fernandez", pos: "CM", ovr: 85 }, { name: "Tigana", pos: "CM", ovr: 86 },
    { name: "Giresse", pos: "CM", ovr: 86 }, { name: "Papin", pos: "ST", ovr: 87 },
    { name: "Rocheteau", pos: "RW", ovr: 83 }, { name: "Stopyra", pos: "ST", ovr: 80 },
  ]},
  { nation: "France", year: 1998, result: "🏆 Champions", ovr: 95, players: [
    { name: "Barthez", pos: "GK", ovr: 90 }, { name: "Lizarazu", pos: "LB", ovr: 87 },
    { name: "Desailly", pos: "CB", ovr: 90 }, { name: "Leboeuf", pos: "CB", ovr: 83 },
    { name: "Thuram", pos: "RB", ovr: 89 }, { name: "Deschamps", pos: "CM", ovr: 87 },
    { name: "Petit", pos: "CM", ovr: 84 }, { name: "Karembeu", pos: "CM", ovr: 81 },
    { name: "Zidane", pos: "AM", ovr: 97 }, { name: "Djorkaeff", pos: "AM", ovr: 87 },
    { name: "Henry", pos: "ST", ovr: 89 }, { name: "Trezeguet", pos: "ST", ovr: 87 },
  ]},
  { nation: "France", year: 2006, result: "Final", ovr: 91, players: [
    { name: "Barthez", pos: "GK", ovr: 87 }, { name: "Sagnol", pos: "RB", ovr: 85 },
    { name: "Gallas", pos: "CB", ovr: 86 }, { name: "Abidal", pos: "LB", ovr: 86 },
    { name: "Vieira", pos: "CM", ovr: 89 }, { name: "Makelele", pos: "CM", ovr: 89 },
    { name: "Ribery", pos: "LW", ovr: 87 }, { name: "Zidane", pos: "AM", ovr: 96 },
    { name: "Malouda", pos: "LW", ovr: 83 }, { name: "Henry", pos: "ST", ovr: 92 },
    { name: "Trezeguet", pos: "ST", ovr: 87 }, { name: "Wiltord", pos: "RW", ovr: 82 },
  ]},
  { nation: "France", year: 2018, result: "🏆 Champions", ovr: 94, players: [
    { name: "Lloris", pos: "GK", ovr: 90 }, { name: "Pavard", pos: "RB", ovr: 84 },
    { name: "Varane", pos: "CB", ovr: 90 }, { name: "Umtiti", pos: "CB", ovr: 85 },
    { name: "Hernandez", pos: "LB", ovr: 84 }, { name: "Pogba", pos: "CM", ovr: 90 },
    { name: "Kanté", pos: "CM", ovr: 92 }, { name: "Mbappé", pos: "RW", ovr: 94 },
    { name: "Griezmann", pos: "AM", ovr: 91 }, { name: "Giroud", pos: "ST", ovr: 83 },
    { name: "Dembélé", pos: "LW", ovr: 84 }, { name: "Matuidi", pos: "CM", ovr: 83 },
    { name: "Thauvin", pos: "RW", ovr: 82 },
  ]},
  { nation: "Netherlands", year: 1974, result: "Final", ovr: 95, players: [
    { name: "Jongbloed", pos: "GK", ovr: 84 }, { name: "Suurbier", pos: "RB", ovr: 83 },
    { name: "Rijsbergen", pos: "CB", ovr: 81 }, { name: "Haan", pos: "CB", ovr: 83 },
    { name: "Krol", pos: "LB", ovr: 87 }, { name: "Jansen", pos: "CM", ovr: 83 },
    { name: "Neeskens", pos: "CM", ovr: 90 }, { name: "Van Hanegem", pos: "CM", ovr: 87 },
    { name: "Rep", pos: "RW", ovr: 83 }, { name: "Cruyff", pos: "AM", ovr: 98 },
    { name: "Rensenbrink", pos: "LW", ovr: 85 }, { name: "De Jong", pos: "ST", ovr: 80 },
  ]},
  { nation: "Netherlands", year: 1978, result: "Final", ovr: 91, players: [
    { name: "Jongbloed", pos: "GK", ovr: 83 }, { name: "Poortvliet", pos: "RB", ovr: 82 },
    { name: "Brandts", pos: "CB", ovr: 83 }, { name: "Krol", pos: "LB", ovr: 87 },
    { name: "Jansen", pos: "CM", ovr: 82 }, { name: "Neeskens", pos: "CM", ovr: 88 },
    { name: "Haan", pos: "CM", ovr: 82 }, { name: "Rep", pos: "RW", ovr: 83 },
    { name: "Rensenbrink", pos: "LW", ovr: 86 }, { name: "Van der Kerkhof", pos: "ST", ovr: 82 },
    { name: "Nanninga", pos: "ST", ovr: 79 },
  ]},
  { nation: "Netherlands", year: 1998, result: "4th", ovr: 91, players: [
    { name: "Van der Sar", pos: "GK", ovr: 89 }, { name: "Reiziger", pos: "RB", ovr: 83 },
    { name: "Frank de Boer", pos: "CB", ovr: 88 }, { name: "Stam", pos: "CB", ovr: 91 },
    { name: "Numan", pos: "LB", ovr: 82 }, { name: "Davids", pos: "CM", ovr: 88 },
    { name: "Ronald de Boer", pos: "CM", ovr: 84 }, { name: "Seedorf", pos: "CM", ovr: 88 },
    { name: "Bergkamp", pos: "AM", ovr: 93 }, { name: "Kluivert", pos: "ST", ovr: 89 },
    { name: "Overmars", pos: "LW", ovr: 88 }, { name: "Cocu", pos: "CM", ovr: 83 },
  ]},
  { nation: "Netherlands", year: 2010, result: "Final", ovr: 91, players: [
    { name: "Stekelenburg", pos: "GK", ovr: 84 }, { name: "Van der Wiel", pos: "RB", ovr: 83 },
    { name: "Mathijsen", pos: "CB", ovr: 82 }, { name: "Heitinga", pos: "CB", ovr: 83 },
    { name: "Van Bronckhorst", pos: "LB", ovr: 85 }, { name: "Van Bommel", pos: "CM", ovr: 85 },
    { name: "De Jong", pos: "CM", ovr: 85 }, { name: "Sneijder", pos: "AM", ovr: 91 },
    { name: "Robben", pos: "RW", ovr: 92 }, { name: "Van Persie", pos: "ST", ovr: 89 },
    { name: "Kuyt", pos: "LW", ovr: 82 },
  ]},
  { nation: "Netherlands", year: 2014, result: "3rd", ovr: 90, players: [
    { name: "Cillessen", pos: "GK", ovr: 83 }, { name: "Blind", pos: "CB", ovr: 83 },
    { name: "De Vrij", pos: "CB", ovr: 85 }, { name: "Vlaar", pos: "CB", ovr: 83 },
    { name: "Janmaat", pos: "RB", ovr: 81 }, { name: "Van Persie", pos: "ST", ovr: 90 },
    { name: "Robben", pos: "RW", ovr: 92 }, { name: "Sneijder", pos: "AM", ovr: 88 },
    { name: "De Jong", pos: "CM", ovr: 84 }, { name: "Wijnaldum", pos: "CM", ovr: 84 },
    { name: "Depay", pos: "LW", ovr: 82 },
  ]},
  { nation: "Spain", year: 2010, result: "🏆 Champions", ovr: 96, players: [
    { name: "Casillas", pos: "GK", ovr: 93 }, { name: "Sergio Ramos", pos: "RB", ovr: 91 },
    { name: "Piqué", pos: "CB", ovr: 89 }, { name: "Puyol", pos: "CB", ovr: 90 },
    { name: "Capdevila", pos: "LB", ovr: 82 }, { name: "Busquets", pos: "CM", ovr: 88 },
    { name: "Xavi", pos: "CM", ovr: 95 }, { name: "Iniesta", pos: "AM", ovr: 95 },
    { name: "David Villa", pos: "ST", ovr: 91 }, { name: "Torres", pos: "ST", ovr: 88 },
    { name: "Pedro", pos: "RW", ovr: 83 }, { name: "Silva", pos: "AM", ovr: 90 },
    { name: "Fabregas", pos: "AM", ovr: 88 }, { name: "Navas", pos: "RW", ovr: 83 },
  ]},
  { nation: "Spain", year: 2014, result: "Group", ovr: 89, players: [
    { name: "Casillas", pos: "GK", ovr: 90 }, { name: "Azpilicueta", pos: "RB", ovr: 83 },
    { name: "Piqué", pos: "CB", ovr: 88 }, { name: "Sergio Ramos", pos: "CB", ovr: 90 },
    { name: "Alba", pos: "LB", ovr: 86 }, { name: "Busquets", pos: "CM", ovr: 87 },
    { name: "Xavi", pos: "CM", ovr: 91 }, { name: "Iniesta", pos: "AM", ovr: 92 },
    { name: "Silva", pos: "AM", ovr: 89 }, { name: "Diego Costa", pos: "ST", ovr: 85 },
    { name: "Torres", pos: "ST", ovr: 83 }, { name: "Fabregas", pos: "AM", ovr: 86 },
  ]},
  { nation: "England", year: 1966, result: "🏆 Champions", ovr: 92, players: [
    { name: "Gordon Banks", pos: "GK", ovr: 94 }, { name: "Cohen", pos: "RB", ovr: 82 },
    { name: "Jack Charlton", pos: "CB", ovr: 86 }, { name: "Bobby Moore", pos: "CB", ovr: 95 },
    { name: "Wilson", pos: "LB", ovr: 83 }, { name: "Nobby Stiles", pos: "CM", ovr: 85 },
    { name: "Bobby Charlton", pos: "CM", ovr: 92 }, { name: "Ball", pos: "CM", ovr: 86 },
    { name: "Peters", pos: "AM", ovr: 84 }, { name: "Geoff Hurst", pos: "ST", ovr: 87 },
    { name: "Roger Hunt", pos: "ST", ovr: 83 }, { name: "Greaves", pos: "ST", ovr: 89 },
    { name: "Callaghan", pos: "RW", ovr: 79 },
  ]},
  { nation: "England", year: 1986, result: "QF", ovr: 87, players: [
    { name: "Shilton", pos: "GK", ovr: 89 }, { name: "Stevens", pos: "RB", ovr: 80 },
    { name: "Fenwick", pos: "CB", ovr: 80 }, { name: "Butcher", pos: "CB", ovr: 83 },
    { name: "Sansom", pos: "LB", ovr: 82 }, { name: "Reid", pos: "CM", ovr: 80 },
    { name: "Wilkins", pos: "CM", ovr: 83 }, { name: "Waddle", pos: "RW", ovr: 86 },
    { name: "Hoddle", pos: "AM", ovr: 87 }, { name: "Gary Lineker", pos: "ST", ovr: 91 },
    { name: "Beardsley", pos: "ST", ovr: 84 },
  ]},
  { nation: "England", year: 1990, result: "4th", ovr: 87, players: [
    { name: "Shilton", pos: "GK", ovr: 87 }, { name: "Parker", pos: "RB", ovr: 80 },
    { name: "Walker", pos: "CB", ovr: 83 }, { name: "Butcher", pos: "CB", ovr: 82 },
    { name: "Pearce", pos: "LB", ovr: 83 }, { name: "Waddle", pos: "RW", ovr: 87 },
    { name: "Gascoigne", pos: "AM", ovr: 91 }, { name: "Platt", pos: "CM", ovr: 83 },
    { name: "Barnes", pos: "LW", ovr: 86 }, { name: "Gary Lineker", pos: "ST", ovr: 89 },
    { name: "Beardsley", pos: "ST", ovr: 83 },
  ]},
  { nation: "England", year: 1998, result: "R16", ovr: 84, players: [
    { name: "Seaman", pos: "GK", ovr: 86 }, { name: "G. Neville", pos: "RB", ovr: 83 },
    { name: "Adams", pos: "CB", ovr: 87 }, { name: "Campbell", pos: "CB", ovr: 86 },
    { name: "Southgate", pos: "CB", ovr: 82 }, { name: "Ince", pos: "CM", ovr: 82 },
    { name: "Beckham", pos: "CM", ovr: 90 }, { name: "Scholes", pos: "CM", ovr: 89 },
    { name: "Owen", pos: "ST", ovr: 88 }, { name: "Shearer", pos: "ST", ovr: 90 },
    { name: "McManaman", pos: "LW", ovr: 82 },
  ]},
  { nation: "England", year: 2018, result: "4th", ovr: 87, players: [
    { name: "Pickford", pos: "GK", ovr: 85 }, { name: "Trippier", pos: "RB", ovr: 84 },
    { name: "Stones", pos: "CB", ovr: 83 }, { name: "Maguire", pos: "CB", ovr: 84 },
    { name: "Young", pos: "LB", ovr: 80 }, { name: "Henderson", pos: "CM", ovr: 83 },
    { name: "Dier", pos: "CM", ovr: 80 }, { name: "Dele Alli", pos: "AM", ovr: 85 },
    { name: "Harry Kane", pos: "ST", ovr: 91 }, { name: "Rashford", pos: "LW", ovr: 84 },
    { name: "Sterling", pos: "RW", ovr: 87 }, { name: "Walker", pos: "RB", ovr: 83 },
  ]},
  { nation: "Portugal", year: 1966, result: "3rd", ovr: 89, players: [
    { name: "José Pereira", pos: "GK", ovr: 82 }, { name: "Festa", pos: "RB", ovr: 79 },
    { name: "Vicente", pos: "CB", ovr: 80 }, { name: "Baptista", pos: "CB", ovr: 79 },
    { name: "Hilário", pos: "LB", ovr: 80 }, { name: "Graca", pos: "CM", ovr: 80 },
    { name: "Coluna", pos: "CM", ovr: 86 }, { name: "Torres", pos: "RW", ovr: 82 },
    { name: "Eusébio", pos: "ST", ovr: 96 }, { name: "Augusto", pos: "LW", ovr: 82 },
    { name: "Simões", pos: "AM", ovr: 83 },
  ]},
  { nation: "Portugal", year: 2006, result: "4th", ovr: 91, players: [
    { name: "Ricardo", pos: "GK", ovr: 84 }, { name: "Miguel", pos: "RB", ovr: 82 },
    { name: "Ricardo Carvalho", pos: "CB", ovr: 88 }, { name: "Caneira", pos: "CB", ovr: 80 },
    { name: "Nuno Valente", pos: "LB", ovr: 81 }, { name: "Costinha", pos: "CM", ovr: 81 },
    { name: "Deco", pos: "AM", ovr: 90 }, { name: "Figo", pos: "RW", ovr: 91 },
    { name: "Ronaldo", pos: "LW", ovr: 91 }, { name: "Pauleta", pos: "ST", ovr: 84 },
    { name: "Maniche", pos: "CM", ovr: 83 }, { name: "Simão", pos: "LW", ovr: 82 },
  ]},
  { nation: "Portugal", year: 2022, result: "QF", ovr: 90, players: [
    { name: "Diogo Costa", pos: "GK", ovr: 85 }, { name: "Cancelo", pos: "RB", ovr: 89 },
    { name: "Pepe", pos: "CB", ovr: 85 }, { name: "Rúben Dias", pos: "CB", ovr: 91 },
    { name: "Guerreiro", pos: "LB", ovr: 84 }, { name: "William Carvalho", pos: "CM", ovr: 82 },
    { name: "Bernardo Silva", pos: "AM", ovr: 91 }, { name: "Bruno Fernandes", pos: "AM", ovr: 90 },
    { name: "Ronaldo", pos: "ST", ovr: 91 }, { name: "Félix", pos: "AM", ovr: 87 },
    { name: "Leão", pos: "LW", ovr: 86 }, { name: "Gonçalo Ramos", pos: "ST", ovr: 84 },
    { name: "Vitinha", pos: "CM", ovr: 83 },
  ]},
  { nation: "Hungary", year: 1954, result: "Final", ovr: 94, players: [
    { name: "Grosics", pos: "GK", ovr: 88 }, { name: "Buzánszky", pos: "RB", ovr: 81 },
    { name: "Lóránt", pos: "CB", ovr: 83 }, { name: "Lantos", pos: "LB", ovr: 82 },
    { name: "Bozsik", pos: "CM", ovr: 89 }, { name: "Zakariás", pos: "CM", ovr: 82 },
    { name: "Budai", pos: "RW", ovr: 83 }, { name: "Kocsis", pos: "ST", ovr: 94 },
    { name: "Hidegkuti", pos: "AM", ovr: 91 }, { name: "Puskás", pos: "ST", ovr: 97 },
    { name: "Czibor", pos: "LW", ovr: 88 },
  ]},
  { nation: "Uruguay", year: 1950, result: "🏆 Champions", ovr: 90, players: [
    { name: "Máspoli", pos: "GK", ovr: 86 }, { name: "Martínez", pos: "RB", ovr: 80 },
    { name: "Tejera", pos: "CB", ovr: 81 }, { name: "Gambetta", pos: "LB", ovr: 80 },
    { name: "Varela", pos: "CM", ovr: 88 }, { name: "Andrade", pos: "CM", ovr: 85 },
    { name: "Ghiggia", pos: "RW", ovr: 88 }, { name: "Pérez", pos: "AM", ovr: 82 },
    { name: "Míguez", pos: "ST", ovr: 83 }, { name: "Schiaffino", pos: "AM", ovr: 92 },
    { name: "Morán", pos: "LW", ovr: 79 },
  ]},
  { nation: "Uruguay", year: 2010, result: "4th", ovr: 87, players: [
    { name: "Muslera", pos: "GK", ovr: 84 }, { name: "Maxi Pereira", pos: "RB", ovr: 82 },
    { name: "Lugano", pos: "CB", ovr: 83 }, { name: "Godin", pos: "CB", ovr: 88 },
    { name: "Victorino", pos: "LB", ovr: 80 }, { name: "Arévalo", pos: "CM", ovr: 79 },
    { name: "Gargano", pos: "CM", ovr: 79 }, { name: "Forlan", pos: "ST", ovr: 90 },
    { name: "Suárez", pos: "ST", ovr: 92 }, { name: "Cavani", pos: "ST", ovr: 88 },
    { name: "Álvaro Pereira", pos: "LB", ovr: 80 },
  ]},
  { nation: "Croatia", year: 1998, result: "3rd", ovr: 88, players: [
    { name: "Ladić", pos: "GK", ovr: 84 }, { name: "Jurić", pos: "RB", ovr: 79 },
    { name: "Šimić", pos: "CB", ovr: 82 }, { name: "Bilić", pos: "CB", ovr: 83 },
    { name: "Jarni", pos: "LB", ovr: 82 }, { name: "Asanović", pos: "CM", ovr: 83 },
    { name: "Prosinečki", pos: "AM", ovr: 87 }, { name: "Boban", pos: "CM", ovr: 89 },
    { name: "Šuker", pos: "ST", ovr: 91 }, { name: "Stanić", pos: "RW", ovr: 80 },
    { name: "Boksić", pos: "ST", ovr: 85 },
  ]},
  { nation: "Croatia", year: 2018, result: "Final", ovr: 89, players: [
    { name: "Subašić", pos: "GK", ovr: 84 }, { name: "Vrsaljko", pos: "RB", ovr: 83 },
    { name: "Lovren", pos: "CB", ovr: 83 }, { name: "Vida", pos: "CB", ovr: 82 },
    { name: "Strinić", pos: "LB", ovr: 79 }, { name: "Modrić", pos: "CM", ovr: 95 },
    { name: "Rakitić", pos: "CM", ovr: 88 }, { name: "Brozović", pos: "CM", ovr: 85 },
    { name: "Rebić", pos: "LW", ovr: 83 }, { name: "Mandžukić", pos: "ST", ovr: 85 },
    { name: "Perišić", pos: "LW", ovr: 86 }, { name: "Kovačić", pos: "CM", ovr: 84 },
    { name: "Kramarić", pos: "ST", ovr: 83 },
  ]},
  { nation: "Belgium", year: 2018, result: "3rd", ovr: 91, players: [
    { name: "Courtois", pos: "GK", ovr: 91 }, { name: "Alderweireld", pos: "CB", ovr: 88 },
    { name: "Kompany", pos: "CB", ovr: 89 }, { name: "Vertonghen", pos: "CB", ovr: 87 },
    { name: "Chadli", pos: "LW", ovr: 80 }, { name: "Witsel", pos: "CM", ovr: 86 },
    { name: "De Bruyne", pos: "AM", ovr: 93 }, { name: "Mertens", pos: "AM", ovr: 87 },
    { name: "Hazard", pos: "LW", ovr: 92 }, { name: "Lukaku", pos: "ST", ovr: 88 },
    { name: "Carrasco", pos: "LW", ovr: 82 }, { name: "Fellaini", pos: "CM", ovr: 82 },
    { name: "Dembélé", pos: "CM", ovr: 83 }, { name: "Batshuayi", pos: "ST", ovr: 80 },
  ]},
  { nation: "Morocco", year: 2022, result: "4th", ovr: 87, players: [
    { name: "Bono", pos: "GK", ovr: 88 }, { name: "Hakimi", pos: "RB", ovr: 89 },
    { name: "Aguerd", pos: "CB", ovr: 83 }, { name: "El Yamiq", pos: "CB", ovr: 81 },
    { name: "Mazraoui", pos: "RB", ovr: 83 }, { name: "Ounahi", pos: "CM", ovr: 82 },
    { name: "Amrabat", pos: "CM", ovr: 87 }, { name: "Ziyech", pos: "AM", ovr: 86 },
    { name: "En-Nesyri", pos: "ST", ovr: 83 }, { name: "Boufal", pos: "LW", ovr: 82 },
    { name: "Sabiri", pos: "AM", ovr: 80 }, { name: "Dari", pos: "CB", ovr: 80 },
  ]},
  { nation: "Senegal", year: 2002, result: "QF", ovr: 83, players: [
    { name: "Tony Sylva", pos: "GK", ovr: 82 }, { name: "Pape Sarr", pos: "RB", ovr: 78 },
    { name: "Lamine Diatta", pos: "CB", ovr: 80 }, { name: "Ferdinand Coly", pos: "LB", ovr: 79 },
    { name: "Aliou Cissé", pos: "CM", ovr: 80 }, { name: "Salif Diao", pos: "CM", ovr: 82 },
    { name: "Khalilou Fadiga", pos: "AM", ovr: 83 }, { name: "El Hadji Diouf", pos: "RW", ovr: 85 },
    { name: "Diomansy Kamara", pos: "ST", ovr: 79 }, { name: "Papa Bouba Diop", pos: "CM", ovr: 81 },
    { name: "Henri Camara", pos: "ST", ovr: 82 },
  ]},
];// ─── POSITION HELPERS ────────────────────────────────────────────────────────
function eligibleEmptySlots(squad, squadPlayers, slotDefs) {
  const allPlayerPositions = [...new Set(squadPlayers.map(p => p.pos))];
  return slotDefs.reduce((acc, def, i) => {
    if (squad[i] !== null) return acc;
    const canFill = def.eligible.some(e => allPlayerPositions.includes(e));
    if (canFill) acc.push(i);
    return acc;
  }, []);
}

function eligiblePlayersForSlot(slotIdx, squadPlayers, slotDefs) {
  const eligible = slotDefs[slotIdx].eligible;
  return squadPlayers.filter(p => eligible.includes(p.pos));
}

// ─── COLOURS ─────────────────────────────────────────────────────────────────
const FLAG_COLORS = {
  "Brazil": "#009C3B", "W. Germany": "#C00000", "Germany": "#000000",
  "Italy": "#009246", "Argentina": "#74ACDF", "France": "#002395",
  "Spain": "#AA151B", "England": "#CF091E", "Netherlands": "#AE1C28",
  "Portugal": "#006600", "Belgium": "#333", "Croatia": "#FF0000",
  "Uruguay": "#5EB6E4", "Hungary": "#CE2939", "Morocco": "#C1272D",
  "Senegal": "#00853F",
};

function nationInitials(nation) {
  if (nation === "W. Germany") return "WG";
  return nation.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function NationBadge({ nation, size = 28 }) {
  const color = FLAG_COLORS[nation] || "#555";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: size, height: size, borderRadius: "50%", background: color,
      color: "#fff", fontSize: size * 0.32, fontWeight: 800, letterSpacing: 0.3,
      border: "2px solid rgba(255,255,255,0.18)", flexShrink: 0,
    }}>{nationInitials(nation)}</span>
  );
}

function OvrPip({ ovr }) {
  const color = ovr >= 95 ? "#FFD700" : ovr >= 90 ? "#C4A000" : ovr >= 85 ? "#7CB9E8" : "#aaa";
  return (
    <span style={{ fontSize: 10, fontWeight: 800, color, border: `1.5px solid ${color}`, borderRadius: 4, padding: "1px 4px" }}>{ovr}</span>
  );
}

// ─── PITCH ───────────────────────────────────────────────────────────────────
function Pitch({ squad, slotDefs, selectedSlot, highlightSlots, onSlotClick }) {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 300, margin: "0 auto" }}>
      <svg viewBox="0 0 100 100" style={{ width: "100%", display: "block" }}>
        <rect x="4" y="1" width="92" height="98" rx="4" fill="#1a6b2f" />
        {[...Array(9)].map((_, i) => (
          <rect key={i} x="4" y={1 + i * 11} width="92" height="5.5" fill="rgba(255,255,255,0.025)" />
        ))}
        <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="11" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
        <rect x="29" y="1" width="42" height="16" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
        <rect x="37" y="1" width="26" height="8" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
        <rect x="29" y="83" width="42" height="16" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
        <rect x="37" y="91" width="26" height="8" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
      </svg>
      {slotDefs.map((slot, i) => {
        const { x, y } = slot.xy;
        const player = squad[i];
        const isSelected = selectedSlot === i;
        const isHighlighted = highlightSlots && highlightSlots.includes(i) && !player;
        const isEmpty = !player;
        return (
          <div key={i}
            onClick={() => onSlotClick && isHighlighted && onSlotClick(i)}
            style={{
              position: "absolute", left: `${x}%`, top: `${y}%`,
              transform: "translate(-50%,-50%)", textAlign: "center", width: 50,
              cursor: isHighlighted ? "pointer" : "default",
            }}>
            <div style={{
              width: 30, height: 30, borderRadius: "50%", margin: "0 auto 2px",
              background: isSelected
                ? "rgba(196,160,0,0.95)"
                : isHighlighted
                  ? "rgba(74,222,128,0.25)"
                  : player
                    ? `linear-gradient(135deg, ${FLAG_COLORS[player.nation] || "#444"}, rgba(0,0,0,0.5))`
                    : "rgba(255,255,255,0.07)",
              border: isSelected
                ? "2.5px solid #FFD700"
                : isHighlighted
                  ? "2.5px solid #4ade80"
                  : isEmpty
                    ? "2px dashed rgba(255,255,255,0.18)"
                    : "2px solid rgba(255,255,255,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: isSelected
                ? "0 0 12px rgba(196,160,0,0.8)"
                : isHighlighted
                  ? "0 0 8px rgba(74,222,128,0.5)"
                  : "none",
              transition: "all 0.15s",
            }}>
              {player
                ? <span style={{ fontSize: 7.5, fontWeight: 800, color: "#fff" }}>{nationInitials(player.nation)}</span>
                : <span style={{ fontSize: 7, color: isHighlighted ? "#4ade80" : "rgba(255,255,255,0.25)", fontWeight: 700 }}>{slot.label}</span>
              }
            </div>
            {player && (
              <div style={{
                fontSize: 7, color: "#fff", fontWeight: 700, lineHeight: 1.2,
                textShadow: "0 1px 4px rgba(0,0,0,0.9)",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {player.name.split(" ").slice(-1)[0]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── ANIMATED RESULT ROW ─────────────────────────────────────────────────────
function ResultRow({ result, visible, teamName }) {
  const isYou = result.home === "Your XI" || result.away === "Your XI";
  const youWon = isYou && result.winner === "Your XI";
  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(8px)",
      transition: "opacity 0.35s ease, transform 0.35s ease",
    }}>
      <div style={{
        fontSize: 9, color: "#C4A000", fontWeight: 800,
        letterSpacing: 2, textTransform: "uppercase", marginBottom: 4, marginTop: 14,
      }}>
        {result.stage}
      </div>
      <div style={{
        display: "flex", alignItems: "center", gap: 6, padding: "8px 10px",
        background: isYou
          ? (youWon ? "rgba(74,222,128,0.1)" : "rgba(248,113,113,0.09)")
          : "rgba(255,255,255,0.04)",
        borderRadius: 8,
        border: isYou
          ? `1px solid ${youWon ? "rgba(74,222,128,0.3)" : "rgba(248,113,113,0.3)"}`
          : "1px solid rgba(255,255,255,0.06)",
      }}>
        <span style={{
          flex: 1, fontSize: 12,
          fontWeight: result.winner === result.home ? 700 : 400,
          color: result.winner === result.home ? "#fff" : "rgba(255,255,255,0.4)",
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {result.home === "Your XI" ? (teamName || "Your XI") : result.home}
        </span>
        <span style={{
          fontSize: 12, fontWeight: 800, color: "#C4A000",
          minWidth: 56, textAlign: "center", flexShrink: 0,
        }}>
          {result.note}
        </span>
        <span style={{
          flex: 1, fontSize: 12,
          fontWeight: result.winner === result.away ? 700 : 400,
          color: result.winner === result.away ? "#fff" : "rgba(255,255,255,0.4)",
          textAlign: "right", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {result.away === "Your XI" ? (teamName || "Your XI") : result.away}
        </span>
      </div>
    </div>
  );
}

// ─── TOURNAMENT SIM ──────────────────────────────────────────────────────────
const OTHER_NATIONS = [
  "Brazil","Germany","Italy","Argentina","France","Spain","England","Netherlands",
  "Portugal","Belgium","Croatia","Uruguay","Hungary","Senegal","Mexico","Japan",
  "South Korea","Morocco","Denmark","Switzerland","Poland","USA","Sweden","Cameroon",
  "Chile","Serbia","Ecuador","Ghana","Ivory Coast","Colombia","Nigeria","Iran"
];

const NATION_STRENGTHS = {
  "Brazil":88,"Germany":88,"Italy":86,"Argentina":88,"France":88,"Spain":87,
  "England":85,"Netherlands":85,"Portugal":85,"Belgium":84,"Croatia":82,"Uruguay":82,
  "Hungary":80,"Denmark":80,"Switzerland":79,"Mexico":78,"Japan":77,"South Korea":76,
  "Senegal":78,"Morocco":79,"Poland":77,"USA":76,"Sweden":77,"Cameroon":75,
  "Chile":77,"Serbia":76,"Ecuador":74,"Ghana":74,"Ivory Coast":76,"Colombia":78,
  "Nigeria":75,"Iran":73,
};

function teamOvr(squad) {
  const filled = squad.filter(Boolean);
  return filled.length
    ? Math.round(filled.reduce((s, p) => s + p.ovr, 0) / filled.length)
    : 70;
}

function simMatch(sA, sB) {
  const gap = sA - sB;
  const xGA = Math.max(0.4, 1.5 + gap * 0.035);
  const xGB = Math.max(0.4, 1.5 - gap * 0.035);
  const noise = () => (Math.random() + Math.random() + Math.random() - 1.5);
  const gA = Math.max(0, Math.round(xGA + noise() * 1.3));
  const gB = Math.max(0, Math.round(xGB + noise() * 1.3));
  return [gA, gB];
}

function buildGroups(yourStrength) {
  const nations = [...OTHER_NATIONS].sort(() => Math.random() - 0.5);
  const groups = [];
  const letters = "ABCDEFGH";
  const yourGroupIdx = Math.floor(Math.random() * 8);
  for (let g = 0; g < 8; g++) {
    const members = g === yourGroupIdx
      ? [
          { name: "Your XI", strength: yourStrength, pts: 0, gd: 0, gf: 0, isYou: true },
          ...nations.splice(0, 3).map(n => ({
            name: n,
            strength: (NATION_STRENGTHS[n] || 76) + Math.floor(Math.random() * 5) - 2,
            pts: 0, gd: 0, gf: 0,
          })),
        ]
      : nations.splice(0, 4).map(n => ({
          name: n,
          strength: (NATION_STRENGTHS[n] || 76) + Math.floor(Math.random() * 5) - 2,
          pts: 0, gd: 0, gf: 0,
        }));
    groups.push({ name: letters[g], teams: members });
  }
  return groups;
}

function simGroups(groups) {
  return groups.map(g => {
    const teams = g.teams.map(t => ({ ...t, pts: 0, gd: 0, gf: 0 }));
    for (let i = 0; i < teams.length; i++) {
      for (let j = i + 1; j < teams.length; j++) {
        const [ga, gb] = simMatch(teams[i].strength, teams[j].strength);
        teams[i].gf += ga; teams[i].gd += ga - gb;
        teams[j].gf += gb; teams[j].gd += gb - ga;
        if (ga > gb) teams[i].pts += 3;
        else if (ga < gb) teams[j].pts += 3;
        else { teams[i].pts += 1; teams[j].pts += 1; }
      }
    }
    teams.sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
    return { ...g, teams, q: [teams[0], teams[1]] };
  });
}

function simKO(teams, strengthFloor = 0) {
  const results = [], winners = [];
  for (let i = 0; i < teams.length; i += 2) {
    const a = { ...teams[i],   strength: Math.max(teams[i].strength,   strengthFloor) };
    const b = { ...teams[i+1], strength: Math.max(teams[i+1].strength, strengthFloor) };
    const [ga, gb] = simMatch(a.strength, b.strength);
    let winner, note = `${ga}–${gb}`;
    if (ga !== gb) {
      winner = ga > gb ? teams[i] : teams[i+1];
    } else {
      const penEdge = (a.strength - b.strength) / 100;
      winner = Math.random() < 0.5 + penEdge ? teams[i] : teams[i+1];
      note = `${ga}–${gb} (pens)`;
    }
    results.push({ home: a.name, away: b.name, hg: ga, ag: gb, winner: winner.name, note });
    winners.push(winner);
  }
  return { results, winners };
}

function flattenResults(tournament) {
  const stages = [
    { label: "Round of 16",   results: tournament.r16.results },
    { label: "Quarter-Finals", results: tournament.qf.results },
    { label: "Semi-Finals",   results: tournament.sf.results },
    { label: "3rd Place",     results: tournament.third.results },
    { label: "🏆 Final",      results: tournament.final.results },
  ];
  const flat = [];
  stages.forEach(s => s.results.forEach(r => flat.push({ ...r, stage: s.label })));
  return flat;
}// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState("intro");
  const [teamName, setTeamName] = useState("");
  const [showStats, setShowStats] = useState(true);
  const [formation, setFormation] = useState("4-3-3");
  const [wildcardUsed, setWildcardUsed] = useState(false);
  const [squad, setSquad] = useState(Array(11).fill(null));
  const [currentSquad, setCurrentSquad] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [wheelLabel, setWheelLabel] = useState(null);
  const [tournament, setTournament] = useState(null);
  const [finalPlace, setFinalPlace] = useState(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [allResults, setAllResults] = useState([]);
  const [revealDone, setRevealDone] = useState(false);
  const [awards, setAwards] = useState(null);
  const [shareStatus, setShareStatus] = useState("idle");
  const timerRef = useRef(null);
  const revealRef = useRef(null);

  const displayName = teamName.trim() || "Your XI";
  const SLOT_DEFS = getSlotDefs(formation);

  const filledCount = squad.filter(Boolean).length;
  const allFilled = filledCount === 11;
  const avgOvr = filledCount
    ? Math.round(squad.filter(Boolean).reduce((s, p) => s + p.ovr, 0) / filledCount)
    : 0;

  const availableSlots = currentSquad
    ? eligibleEmptySlots(squad, currentSquad.players, SLOT_DEFS)
    : [];

  // ── SPIN ──────────────────────────────────────────────────────────────────
  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setCurrentSquad(null);
    setSelectedSlot(null);
    let count = 0;
    const total = 12 + Math.floor(Math.random() * 8);
    timerRef.current = setInterval(() => {
      const rand = WC_SQUADS[Math.floor(Math.random() * WC_SQUADS.length)];
      setWheelLabel(`${rand.nation} ${rand.year}`);
      count++;
      if (count >= total) {
        clearInterval(timerRef.current);
        const picked = WC_SQUADS[Math.floor(Math.random() * WC_SQUADS.length)];
        setCurrentSquad(picked);
        setWheelLabel(null);
        setSpinning(false);
        setSpinCount(c => c + 1);
      }
    }, 80);
  };

  // ── WILDCARD SPIN ─────────────────────────────────────────────────────────
  const useWildcard = () => {
    if (wildcardUsed || spinning) return;
    setWildcardUsed(true);
    setCurrentSquad(null);
    setSelectedSlot(null);
    setSpinning(true);
    let count = 0;
    const total = 12 + Math.floor(Math.random() * 8);
    timerRef.current = setInterval(() => {
      const rand = WC_SQUADS[Math.floor(Math.random() * WC_SQUADS.length)];
      setWheelLabel(`${rand.nation} ${rand.year}`);
      count++;
      if (count >= total) {
        clearInterval(timerRef.current);
        const picked = WC_SQUADS[Math.floor(Math.random() * WC_SQUADS.length)];
        setCurrentSquad(picked);
        setWheelLabel(null);
        setSpinning(false);
        setSpinCount(c => c + 1);
      }
    }, 80);
  };

  // ── PICK PLAYER ───────────────────────────────────────────────────────────
  const pickPlayer = (player) => {
    if (selectedSlot === null) return;
    const newSquad = [...squad];
    newSquad[selectedSlot] = { ...player, nation: currentSquad.nation, year: currentSquad.year };
    setSquad(newSquad);
    setSelectedSlot(null);
    setCurrentSquad(null);
  };

  // ── AWARD POOLS ───────────────────────────────────────────────────────────
  const GOLDEN_BOOT_POOL = [
    { name: "Just Fontaine",      nation: "France",    year: 1958, goals: 13 },
    { name: "Sandor Kocsis",      nation: "Hungary",   year: 1954, goals: 11 },
    { name: "Gerd Müller",        nation: "W. Germany",year: 1970, goals: 10 },
    { name: "Eusébio",            nation: "Portugal",  year: 1966, goals: 9  },
    { name: "Ronaldo R9",         nation: "Brazil",    year: 2002, goals: 8  },
    { name: "Lionel Messi",       nation: "Argentina", year: 2022, goals: 7  },
    { name: "Miroslav Klose",     nation: "Germany",   year: 2006, goals: 6  },
    { name: "Gary Lineker",       nation: "England",   year: 1986, goals: 6  },
    { name: "Paolo Rossi",        nation: "Italy",     year: 1982, goals: 6  },
    { name: "Harry Kane",         nation: "England",   year: 2018, goals: 6  },
    { name: "Davor Šuker",        nation: "Croatia",   year: 1998, goals: 6  },
    { name: "Pelé",               nation: "Brazil",    year: 1958, goals: 6  },
    { name: "Schillaci",          nation: "Italy",     year: 1990, goals: 6  },
    { name: "Diego Maradona",     nation: "Argentina", year: 1986, goals: 5  },
    { name: "Romário",            nation: "Brazil",    year: 1994, goals: 5  },
    { name: "David Villa",        nation: "Spain",     year: 2010, goals: 5  },
    { name: "Rivaldo",            nation: "Brazil",    year: 2002, goals: 5  },
    { name: "Thomas Müller",      nation: "Germany",   year: 2010, goals: 5  },
    { name: "Kylian Mbappé",      nation: "France",    year: 2018, goals: 4  },
    { name: "Lautaro Martínez",   nation: "Argentina", year: 2022, goals: 4  },
  ];

  const GOLDEN_GLOVE_POOL = [
    { name: "Manuel Neuer",       nation: "Germany",     year: 2014 },
    { name: "Iker Casillas",      nation: "Spain",       year: 2010 },
    { name: "Oliver Kahn",        nation: "Germany",     year: 2002 },
    { name: "Gianluigi Buffon",   nation: "Italy",       year: 2006 },
    { name: "Gordon Banks",       nation: "England",     year: 1966 },
    { name: "Dino Zoff",          nation: "Italy",       year: 1982 },
    { name: "Sepp Maier",         nation: "W. Germany",  year: 1974 },
    { name: "Fabien Barthez",     nation: "France",      year: 1998 },
    { name: "Peter Schmeichel",   nation: "Denmark",     year: 1998 },
    { name: "Emiliano Martínez",  nation: "Argentina",   year: 2022 },
    { name: "Bono",               nation: "Morocco",     year: 2022 },
    { name: "Hugo Lloris",        nation: "France",      year: 2018 },
    { name: "Thibaut Courtois",   nation: "Belgium",     year: 2018 },
    { name: "Edwin van der Sar",  nation: "Netherlands", year: 1998 },
    { name: "Grosics",            nation: "Hungary",     year: 1954 },
    { name: "Taffarel",           nation: "Brazil",      year: 1994 },
  ];

  const GOAL_OF_TOURNAMENT_POOL = [
    { name: "Carlos Alberto",     nation: "Brazil",      year: 1970, desc: "The perfect team goal to seal the 1970 final" },
    { name: "Diego Maradona",     nation: "Argentina",   year: 1986, desc: "60-yard solo run past five England players" },
    { name: "Zinedine Zidane",    nation: "France",      year: 1998, desc: "Unstoppable volley off a Brazilian cross" },
    { name: "Ronaldo R9",         nation: "Brazil",      year: 2002, desc: "Clinical finish after ghosting past defenders" },
    { name: "Robin van Persie",   nation: "Netherlands", year: 2014, desc: "Flying header into the top corner vs Spain" },
    { name: "James Rodríguez",    nation: "Colombia",    year: 2014, desc: "Chest control and thunderous volley vs Uruguay" },
    { name: "Eusébio",            nation: "Portugal",    year: 1966, desc: "Explosive strike from the edge of the area" },
    { name: "Pelé",               nation: "Brazil",      year: 1958, desc: "Audacious overhead kick at age 17" },
    { name: "Archie Gemmill",     nation: "Scotland",    year: 1978, desc: "Weaving solo run through the Dutch defence" },
    { name: "Saeed Al-Owairan",   nation: "Saudi Arabia",year: 1994, desc: "70-yard run past five Belgians" },
    { name: "Kylian Mbappé",      nation: "France",      year: 2018, desc: "Rocket into the top corner in the final" },
    { name: "Luka Modrić",        nation: "Croatia",     year: 2018, desc: "Stunning long-range drive vs Argentina" },
    { name: "Dennis Bergkamp",    nation: "Netherlands", year: 1998, desc: "First touch and instant swivel finish vs Argentina" },
    { name: "Roberto Baggio",     nation: "Italy",       year: 1990, desc: "Solo dribble and cool finish vs Czechoslovakia" },
    { name: "Garrincha",          nation: "Brazil",      year: 1962, desc: "Bending free-kick that defied physics" },
    { name: "Gerd Müller",        nation: "W. Germany",  year: 1974, desc: "Pirouette and finish in the final" },
  ];

  const pickRandom = arr => arr[Math.floor(Math.random() * arr.length)];

  // ── SIMULATE ──────────────────────────────────────────────────────────────
  const simulate = () => {
    const str = teamOvr(squad);
    const groups = simGroups(buildGroups(str));
    const q = groups.flatMap(g => g.q);
    const r16   = simKO(q,            78);
    const qf    = simKO(r16.winners,  82);
    const sf    = simKO(qf.winners,   85);
    const sfLosers = sf.results.map(r => {
      const loserName = r.winner === r.home ? r.away : r.home;
      return qf.winners.find(t => t.name === loserName);
    }).filter(Boolean);
    const third = simKO(sfLosers.length === 2 ? sfLosers : sf.winners.slice(0, 2), 84);
    const final = simKO(sf.winners, 87);

    const youIn  = stage => stage.results.find(r => r.home === "Your XI" || r.away === "Your XI");
    const youWon = stage => { const m = youIn(stage); return m && m.winner === "Your XI"; };

    let place = "Group Stage";
    if (youIn(r16)) {
      place = youWon(r16) ? "Quarter-Finals" : "Round of 16";
      if (youIn(qf)) {
        place = youWon(qf) ? "Semi-Finals" : "Quarter-Finals";
        if (youIn(sf)) {
          if (youWon(sf)) {
            place = "The Final";
            if (youIn(final)) place = youWon(final) ? "🏆 WORLD CHAMPIONS" : "Runners-Up";
          } else {
            place = "Third Place Play-off";
            if (youIn(third)) place = youWon(third) ? "3rd Place 🥉" : "4th Place";
          }
        }
      }
    }

    const t = { groups, r16, qf, sf, third, final, champion: final.winners[0] };
    const flat = flattenResults(t);
    const goldenBoot       = pickRandom(GOLDEN_BOOT_POOL);
    const goldenGlove      = pickRandom(GOLDEN_GLOVE_POOL);
    const goalOfTournament = pickRandom(GOAL_OF_TOURNAMENT_POOL);

    setTournament(t);
    setFinalPlace(place);
    setAllResults(flat);
    setAwards({ goldenBoot, goldenGlove, goalOfTournament });
    setRevealedCount(0);
    setRevealDone(false);
    setPhase("results");
  };

  // ── ANIMATE RESULTS ───────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== "results" || allResults.length === 0) return;
    if (revealedCount >= allResults.length) { setRevealDone(true); return; }
    revealRef.current = setTimeout(() => setRevealedCount(c => c + 1), 1000);
    return () => clearTimeout(revealRef.current);
  }, [phase, revealedCount, allResults]);

  // ── SHARE ─────────────────────────────────────────────────────────────────
  const buildShareText = () => {
    const name = displayName;
    const resultEmoji = finalPlace?.includes("CHAMPIONS") ? "🏆"
      : finalPlace?.includes("Runners") ? "🥈"
      : finalPlace?.includes("3rd") ? "🥉" : "⚽";
    const posSlots = SLOT_DEFS.map(s => s.label);
    const squadLines = squad
      .map((p, i) => p ? `${posSlots[i]}: ${p.name} (${p.nation} ${p.year})` : null)
      .filter(Boolean).join("\n");
    const champLine = finalPlace?.includes("CHAMPIONS")
      ? "" : `\n🏆 World Champions: ${tournament?.champion?.name}`;
    const awardsLines = awards
      ? `\n\n🏅 TOURNAMENT AWARDS\n👟 Golden Boot: ${awards.goldenBoot.name} — ${awards.goldenBoot.goals} goals (${awards.goldenBoot.nation} ${awards.goldenBoot.year})\n🧤 Golden Glove: ${awards.goldenGlove.name} (${awards.goldenGlove.nation} ${awards.goldenGlove.year})\n⚽ Goal of the Tournament: ${awards.goalOfTournament.name} (${awards.goalOfTournament.nation} ${awards.goalOfTournament.year})`
      : "";
    return `${resultEmoji} WORLD CUP LEGENDS\n\n${name} (${formation}) — ${finalPlace}${champLine}\n\n📋 MY XI [${formation}]\n${squadLines}${awardsLines}\n\nCan you do better? Play World Cup Legends 👇`;
  };

  const handleShare = async () => {
    const text = buildShareText();
    if (navigator.share) {
      try {
        await navigator.share({ title: "World Cup Legends", text });
        setShareStatus("shared");
        setTimeout(() => setShareStatus("idle"), 2500);
      } catch (e) { /* user cancelled */ }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setShareStatus("copied");
        setTimeout(() => setShareStatus("idle"), 2500);
      } catch (e) {
        window.prompt("Copy this and share it:", text);
      }
    }
  };

  // ── RESET ─────────────────────────────────────────────────────────────────
  const reset = () => {
    clearInterval(timerRef.current);
    clearTimeout(revealRef.current);
    setPhase("intro");
    setSquad(Array(11).fill(null));
    setCurrentSquad(null);
    setSelectedSlot(null);
    setSpinCount(0);
    setWheelLabel(null);
    setTournament(null);
    setFinalPlace(null);
    setAllResults([]);
    setRevealedCount(0);
    setRevealDone(false);
    setAwards(null);
    setShareStatus("idle");
    setWildcardUsed(false);
  };// ─── RENDER ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "#0a0f0a", fontFamily: "Inter, Segoe UI, system-ui, sans-serif", color: "#fff", paddingBottom: 60 }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(180deg,#0d1f0d,#0a0f0a)", borderBottom: "1px solid rgba(196,160,0,0.2)", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#C4A000", letterSpacing: 1 }}>⚽ WORLD CUP LEGENDS</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>
            {phase !== "intro" && displayName !== "Your XI"
              ? <span style={{ color: "#C4A000", fontWeight: 700 }}>{displayName}</span>
              : "1930–2022 · Spin a nation · Build your XI"}
          </div>
        </div>
        {phase !== "intro" && (
          <button onClick={reset} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.45)", borderRadius: 8, padding: "5px 12px", fontSize: 11, cursor: "pointer" }}>↺ Restart</button>
        )}
      </div>

      <div style={{ maxWidth: 460, margin: "0 auto", padding: "0 14px" }}>

        {/* ── INTRO / SETUP ── */}
        {phase === "intro" && (
          <div style={{ paddingTop: 36, maxWidth: 360, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 56, marginBottom: 10 }}>🏆</div>
              <h1 style={{ fontSize: 22, fontWeight: 900, color: "#C4A000", margin: "0 0 6px", letterSpacing: 1 }}>WORLD CUP LEGENDS</h1>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, margin: 0 }}>
                Spin real World Cup squads. Pick one player per spin. Build your XI and take on the world.
              </p>
            </div>

            {/* Team name */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 7 }}>
                Team Name
              </label>
              <input
                type="text"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                maxLength={24}
                placeholder="e.g. FC Legends"
                style={{
                  width: "100%", boxSizing: "border-box",
                  background: "rgba(255,255,255,0.06)",
                  border: "1.5px solid rgba(196,160,0,0.35)",
                  borderRadius: 10, padding: "12px 14px",
                  color: "#fff", fontSize: 15, fontWeight: 700,
                  outline: "none", fontFamily: "inherit",
                }}
              />
              {teamName.trim() && (
                <div style={{ fontSize: 11, color: "#C4A000", marginTop: 5 }}>
                  Playing as: <strong>{teamName.trim()}</strong>
                </div>
              )}
            </div>

            {/* Formation picker */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 7 }}>
                Formation
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                {Object.keys(FORMATIONS).map(f => (
                  <button
                    key={f}
                    onClick={() => setFormation(f)}
                    style={{
                      background: formation === f ? "linear-gradient(135deg,#C4A000,#8B7000)" : "rgba(255,255,255,0.05)",
                      border: formation === f ? "2px solid #C4A000" : "1.5px solid rgba(255,255,255,0.1)",
                      borderRadius: 10, padding: "10px 6px", cursor: "pointer",
                      color: formation === f ? "#fff" : "rgba(255,255,255,0.55)",
                      fontWeight: formation === f ? 800 : 600, fontSize: 13,
                      transition: "all 0.15s",
                    }}>
                    {f}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 6 }}>
                Playing: <span style={{ color: "#C4A000", fontWeight: 700 }}>{formation}</span>
              </div>
            </div>

            {/* Settings — show stats toggle */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 7 }}>
                Settings
              </label>
              <div
                onClick={() => setShowStats(s => !s)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.1)",
                  borderRadius: 10, padding: "12px 14px", cursor: "pointer",
                }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Show player ratings</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
                    {showStats ? "OVR numbers visible during drafting" : "Pick on instinct — no numbers shown"}
                  </div>
                </div>
                <div style={{
                  width: 42, height: 24, borderRadius: 12, flexShrink: 0, marginLeft: 14,
                  background: showStats ? "#C4A000" : "rgba(255,255,255,0.15)",
                  position: "relative", transition: "background 0.2s",
                }}>
                  <div style={{
                    position: "absolute", top: 3, left: showStats ? 21 : 3,
                    width: 18, height: 18, borderRadius: "50%", background: "#fff",
                    transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
                  }} />
                </div>
              </div>
            </div>

            {/* How to play */}
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 28 }}>
              {[
                { icon: "🎰", text: "Spin → land on a real World Cup squad" },
                { icon: "🟢", text: "Green slots show where their players fit" },
                { icon: "👕", text: "Pick one player for their position only" },
                { icon: "🃏", text: "Use your wildcard once to reroll a squad" },
                { icon: "🌍", text: "Fill your XI then simulate the tournament" },
              ].map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "9px 14px" }}>
                  <span style={{ fontSize: 16 }}>{s.icon}</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{s.text}</span>
                </div>
              ))}
            </div>

            <button onClick={() => setPhase("draft")} style={{ width: "100%", background: "linear-gradient(135deg,#C4A000,#8B7000)", border: "none", borderRadius: 12, padding: "15px", color: "#fff", fontWeight: 900, fontSize: 15, cursor: "pointer", boxShadow: "0 6px 28px rgba(196,160,0,0.4)", letterSpacing: 1 }}>
              🎰 START DRAFTING
            </button>
          </div>
        )}

        {/* ── DRAFT ── */}
        {phase === "draft" && (
          <div style={{ paddingTop: 18 }}>

            {/* Status bar */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
                {displayName} · {filledCount}/11 drafted · Spin #{spinCount}
              </span>
              {showStats && (
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                  OVR <span style={{ color: "#C4A000", fontWeight: 800 }}>{avgOvr || "—"}</span>
                </span>
              )}
            </div>

            {/* Progress bar */}
            <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
              {SLOT_DEFS.map((_, i) => (
                <div key={i} style={{ flex: 1, height: 3.5, borderRadius: 2, background: squad[i] ? "#C4A000" : "rgba(255,255,255,0.1)" }} />
              ))}
            </div>

            {/* Pitch */}
            <Pitch
              squad={squad}
              slotDefs={SLOT_DEFS}
              selectedSlot={selectedSlot}
              highlightSlots={currentSquad ? availableSlots : []}
              onSlotClick={(i) => {
                if (!currentSquad) return;
                setSelectedSlot(selectedSlot === i ? null : i);
              }}
            />

            {/* Hint text */}
            <div style={{ textAlign: "center", marginTop: 10, minHeight: 20, fontSize: 12 }}>
              {currentSquad && availableSlots.length === 0 && (
                <span style={{ color: "#f87171" }}>No empty slots match this squad — discard and spin again</span>
              )}
              {currentSquad && availableSlots.length > 0 && selectedSlot === null && (
                <span style={{ color: "#4ade80" }}>👆 Tap a green slot on the pitch first</span>
              )}
              {currentSquad && selectedSlot !== null && (
                <span style={{ color: "#C4A000" }}>
                  Now pick a player below for the <strong>{SLOT_DEFS[selectedSlot].label}</strong> slot
                </span>
              )}
            </div>

            {/* Spin button */}
            {!currentSquad && !allFilled && (
              <div style={{ textAlign: "center", marginTop: 18 }}>
                {spinning && wheelLabel && (
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#C4A000", marginBottom: 12, letterSpacing: 1 }}>
                    {wheelLabel}
                  </div>
                )}
                <button onClick={spin} disabled={spinning} style={{
                  background: spinning ? "rgba(196,160,0,0.25)" : "linear-gradient(135deg,#C4A000,#8B7000)",
                  border: "none", borderRadius: 12, padding: "13px 32px",
                  color: "#fff", fontWeight: 900, fontSize: 15,
                  cursor: spinning ? "not-allowed" : "pointer",
                  boxShadow: "0 4px 22px rgba(196,160,0,0.35)", letterSpacing: 1,
                }}>
                  {spinning ? "⚽ SPINNING..." : "🎰 SPIN THE WHEEL"}
                </button>
              </div>
            )}

            {/* Wildcard button */}
            {currentSquad && !wildcardUsed && !allFilled && (
              <div style={{ textAlign: "center", marginTop: 10 }}>
                <button onClick={useWildcard} style={{
                  background: "rgba(138,43,226,0.15)",
                  border: "1.5px solid rgba(138,43,226,0.6)",
                  borderRadius: 10, padding: "9px 20px",
                  color: "#c084fc", fontWeight: 800, fontSize: 12,
                  cursor: "pointer", letterSpacing: 0.5,
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ fontSize: 16 }}>🃏</span> USE WILDCARD — Respin once
                </button>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 5 }}>
                  1 free reroll left this draft
                </div>
              </div>
            )}
            {wildcardUsed && currentSquad && (
              <div style={{ textAlign: "center", marginTop: 8, fontSize: 10, color: "rgba(138,43,226,0.5)" }}>
                🃏 Wildcard used
              </div>
            )}

            {/* Spun squad player list */}
            {currentSquad && (
              <div style={{ marginTop: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <NationBadge nation={currentSquad.nation} size={36} />
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 900 }}>
                      {currentSquad.nation} <span style={{ color: "#C4A000" }}>{currentSquad.year}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{currentSquad.result}</div>
                  </div>
                  {showStats && (
                    <div style={{ marginLeft: "auto", textAlign: "right" }}>
                      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 1 }}>Team OVR</div>
                      <div style={{ fontSize: 20, fontWeight: 900, color: "#C4A000" }}>{currentSquad.ovr}</div>
                    </div>
                  )}
                </div>

                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 7, textTransform: "uppercase", letterSpacing: 1 }}>
                  {selectedSlot !== null
                    ? `Eligible for ${SLOT_DEFS[selectedSlot].label} — pick one`
                    : "Select a green pitch slot first"}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 5, maxHeight: 300, overflowY: "auto" }}>
                  {currentSquad.players.map((p, i) => {
                    const alreadyUsed = squad.some(s => s && s.name === p.name && s.nation === currentSquad.nation && s.year === currentSquad.year);
                    const fitsSlot = selectedSlot !== null && SLOT_DEFS[selectedSlot].eligible.includes(p.pos);
                    const fitsAnyOpen = availableSlots.some(si => SLOT_DEFS[si].eligible.includes(p.pos));
                    const clickable = !alreadyUsed && fitsSlot && selectedSlot !== null;
                    const dim = alreadyUsed || !fitsAnyOpen;
                    const halfDim = !alreadyUsed && fitsAnyOpen && !fitsSlot;
                    return (
                      <div key={i}
                        onClick={() => clickable && pickPlayer(p)}
                        style={{
                          display: "flex", alignItems: "center", gap: 8,
                          background: clickable ? "rgba(196,160,0,0.1)" : "rgba(255,255,255,0.03)",
                          border: clickable ? "1px solid rgba(196,160,0,0.4)" : "1px solid rgba(255,255,255,0.06)",
                          borderRadius: 9, padding: "8px 12px",
                          cursor: clickable ? "pointer" : "default",
                          opacity: dim ? 0.3 : halfDim ? 0.55 : 1,
                          transition: "all 0.1s",
                        }}>
                        <span style={{
                          fontSize: 9, fontWeight: 800,
                          color: fitsAnyOpen ? "#C4A000" : "rgba(255,255,255,0.3)",
                          border: `1px solid ${fitsAnyOpen ? "rgba(196,160,0,0.5)" : "rgba(255,255,255,0.1)"}`,
                          borderRadius: 3, padding: "1px 4px", minWidth: 24, textAlign: "center",
                        }}>{p.pos}</span>
                        <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                        {alreadyUsed && <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>Added</span>}
                        {showStats && <OvrPip ovr={p.ovr} />}
                      </div>
                    );
                  })}
                </div>

                <button onClick={() => { setCurrentSquad(null); setSelectedSlot(null); }} style={{
                  width: "100%", marginTop: 10, background: "transparent",
                  border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "10px",
                  color: "rgba(255,255,255,0.4)", fontSize: 12, cursor: "pointer",
                }}>
                  ✕ Discard this squad & spin again
                </button>
              </div>
            )}

            {/* Squad ratings + Enter tournament */}
            {allFilled && (() => {
              const hideRatings = !showStats;
              const groups = [
                { label: "Goalkeeper", icon: "🧤", slots: [0],       maxPossible: 94 },
                { label: "Defence",    icon: "🛡️", slots: [1,2,3,4], maxPossible: 95 },
                { label: "Midfield",   icon: "⚙️", slots: [5,6,7],   maxPossible: 99 },
                { label: "Attack",     icon: "⚡", slots: [8,9,10],  maxPossible: 99 },
              ];
              const ratings = groups.map(g => {
                const players = g.slots.map(i => squad[i]).filter(Boolean);
                const avg = players.reduce((s, p) => s + p.ovr, 0) / players.length;
                const pct = Math.min(100, Math.max(0, Math.round((avg - 75) / (g.maxPossible - 75) * 100)));
                const color = pct >= 85 ? "#FFD700" : pct >= 65 ? "#C4A000" : pct >= 45 ? "#7CB9E8" : "#aaa";
                return { ...g, avg: Math.round(avg), pct, color };
              });
              const overallPct = Math.round(ratings.reduce((s, r) => s + r.pct, 0) / ratings.length);
              const overallColor = overallPct >= 85 ? "#FFD700" : overallPct >= 65 ? "#C4A000" : overallPct >= 45 ? "#7CB9E8" : "#aaa";
              return (
                <div style={{ marginTop: 22 }}>
                  {!hideRatings && (
                    <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(196,160,0,0.2)", borderRadius: 14, padding: "16px 16px 14px", marginBottom: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                        <span style={{ fontSize: 11, fontWeight: 800, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: 1 }}>Squad Rating</span>
                        <span style={{ fontSize: 26, fontWeight: 900, color: overallColor }}>
                          {overallPct}<span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.35)" }}>/100</span>
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {ratings.map(r => (
                          <div key={r.label}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 5 }}>
                                <span>{r.icon}</span>{r.label}
                              </span>
                              <span style={{ fontSize: 12, fontWeight: 800, color: r.color }}>
                                {r.pct}<span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontWeight: 400 }}>/100</span>
                              </span>
                            </div>
                            <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                              <div style={{ height: "100%", width: `${r.pct}%`, borderRadius: 3, background: `linear-gradient(90deg, ${r.color}99, ${r.color})`, transition: "width 0.6s ease" }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <button onClick={simulate} style={{
                    width: "100%", background: "linear-gradient(135deg,#C4A000,#8B7000)",
                    border: "none", borderRadius: 12, padding: "15px",
                    color: "#fff", fontWeight: 900, fontSize: 15, cursor: "pointer",
                    boxShadow: "0 6px 28px rgba(196,160,0,0.4)", letterSpacing: 1,
                  }}>
                    🌍 ENTER THE WORLD CUP
                  </button>
                </div>
              );
            })()}
          </div>
        )}{/* ── RESULTS ── */}
        {phase === "results" && tournament && (
          <div style={{ paddingTop: 20 }}>

            {/* Simulating spinner */}
            {!revealDone && (
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>⚽</div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#C4A000", letterSpacing: 1 }}>SIMULATING...</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>Results coming in</div>
              </div>
            )}

            {/* Groups */}
            {revealDone && (
              <>
                <div style={{ fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, marginTop: 10 }}>Group Stage</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                  {tournament.groups.map(g => (
                    <div key={g.name}>
                      <div style={{ fontSize: 9, fontWeight: 800, color: "#C4A000", letterSpacing: 2, marginBottom: 5 }}>GROUP {g.name}</div>
                      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 7, overflow: "hidden" }}>
                        {g.teams.map((t, i) => (
                          <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 8px", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none", background: t.isYou ? "rgba(196,160,0,0.08)" : "transparent" }}>
                            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", width: 10 }}>{i + 1}</span>
                            <span style={{ flex: 1, fontSize: 10, color: t.isYou ? "#C4A000" : "#fff", fontWeight: t.isYou ? 800 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {t.isYou ? displayName : t.name}
                            </span>
                            <span style={{ fontSize: 10, fontWeight: 700 }}>{t.pts}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Knockout results — animated */}
            <div style={{ fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4, marginTop: 16 }}>Knockout Stage</div>
            {allResults.map((r, i) => {
              const isVisible = i < revealedCount;
              const youWonThis = isVisible && (r.home === "Your XI" || r.away === "Your XI") && r.winner === "Your XI";
              const nextStageMap = {
                "Round of 16":   "the Quarter-Finals",
                "Quarter-Finals": "the Semi-Finals",
                "Semi-Finals":   "the Final",
              };
              const nextStageLabel = nextStageMap[r.stage];
              const isLastOfStage = nextStageLabel && (i === allResults.length - 1 || allResults[i + 1].stage !== r.stage);
              const showBanner = youWonThis && isLastOfStage;
              return (
                <div key={i}>
                  <ResultRow result={r} visible={isVisible} teamName={displayName} />
                  {showBanner && (
                    <div style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? "translateY(0)" : "translateY(12px)",
                      transition: "opacity 0.5s ease 0.4s, transform 0.5s ease 0.4s",
                      margin: "18px 0 6px",
                      background: "linear-gradient(135deg, rgba(196,160,0,0.18), rgba(139,112,0,0.12))",
                      border: "2px solid rgba(196,160,0,0.5)",
                      borderRadius: 14, padding: "16px 18px", textAlign: "center",
                    }}>
                      <div style={{ fontSize: 22, marginBottom: 6 }}>🎉</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 }}>
                        {displayName}
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 900, color: "#FFD700", letterSpacing: 0.5 }}>
                        You&apos;re through to
                      </div>
                      <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 2 }}>
                        {nextStageLabel.toUpperCase()}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Progress counter */}
            {!revealDone && (
              <div style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                Simulating... {revealedCount}/{allResults.length}
              </div>
            )}

            {/* Post-reveal: banner, awards, squad, share */}
            {revealDone && awards && (
              <>
                {/* Final result banner */}
                <div style={{
                  background: finalPlace?.includes("CHAMPIONS") ? "linear-gradient(135deg,#C4A000,#8B7000)" : "rgba(255,255,255,0.05)",
                  borderRadius: 16, padding: "22px 20px", textAlign: "center", marginTop: 28, marginBottom: 16,
                  border: `2px solid ${finalPlace?.includes("CHAMPIONS") ? "#FFD700" : "rgba(196,160,0,0.35)"}`,
                  boxShadow: finalPlace?.includes("CHAMPIONS") ? "0 0 40px rgba(196,160,0,0.3)" : "none",
                }}>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>
                    {finalPlace?.includes("CHAMPIONS") ? "🏆" : finalPlace?.includes("Runners") ? "🥈" : finalPlace?.includes("3rd") ? "🥉" : "⚽"}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 4 }}>
                    {displayName} finished
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: finalPlace?.includes("CHAMPIONS") ? "#fff" : "#C4A000", lineHeight: 1.1 }}>
                    {finalPlace}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 8 }}>
                    {showStats ? `OVR ${avgOvr} · ` : ""}{spinCount} spins · {formation}
                  </div>
                </div>

                {/* World champion callout */}
                {!finalPlace?.includes("CHAMPIONS") && (
                  <div style={{ background: "rgba(196,160,0,0.08)", border: "1px solid rgba(196,160,0,0.25)", borderRadius: 12, padding: "14px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 28 }}>🏆</span>
                    <div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 3 }}>World Champions</div>
                      <div style={{ fontSize: 17, fontWeight: 900, color: "#C4A000" }}>{tournament.champion?.name}</div>
                    </div>
                  </div>
                )}

                {/* Tournament Awards */}
                <div style={{ fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10, marginTop: 20 }}>Tournament Awards</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                  <div style={{ background: "rgba(255,215,0,0.07)", border: "1px solid rgba(255,215,0,0.25)", borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 24 }}>👟</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 9, color: "rgba(255,215,0,0.7)", fontWeight: 800, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 3 }}>Golden Boot</div>
                        <div style={{ fontSize: 14, fontWeight: 900, color: "#fff" }}>{awards.goldenBoot.name}</div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 1 }}>{awards.goldenBoot.nation} · {awards.goldenBoot.year} · {awards.goldenBoot.goals} goals</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ background: "rgba(124,185,232,0.07)", border: "1px solid rgba(124,185,232,0.25)", borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 24 }}>🧤</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 9, color: "rgba(124,185,232,0.9)", fontWeight: 800, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 3 }}>Golden Glove</div>
                        <div style={{ fontSize: 14, fontWeight: 900, color: "#fff" }}>{awards.goldenGlove.name}</div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 1 }}>{awards.goldenGlove.nation} · {awards.goldenGlove.year}</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.2)", borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 24 }}>⚽</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 9, color: "rgba(74,222,128,0.9)", fontWeight: 800, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 3 }}>Goal of the Tournament</div>
                        <div style={{ fontSize: 14, fontWeight: 900, color: "#fff" }}>{awards.goalOfTournament.name}</div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 1 }}>{awards.goalOfTournament.nation} · {awards.goalOfTournament.year}</div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 3, fontStyle: "italic" }}>&ldquo;{awards.goalOfTournament.desc}&rdquo;</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Your XI */}
                <div style={{ fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 7, marginTop: 8 }}>Your XI</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 20 }}>
                  {squad.map((p, i) => p && (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "7px 12px" }}>
                      <span style={{ fontSize: 9, color: "#C4A000", fontWeight: 800, border: "1px solid rgba(196,160,0,0.4)", borderRadius: 3, padding: "1px 4px", minWidth: 24, textAlign: "center" }}>{SLOT_DEFS[i].label}</span>
                      <NationBadge nation={p.nation} size={22} />
                      <span style={{ flex: 1, fontSize: 12, fontWeight: 600 }}>{p.name}</span>
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{p.nation} {p.year}</span>
                      {showStats && <OvrPip ovr={p.ovr} />}
                    </div>
                  ))}
                </div>

                {/* Share buttons */}
                <div style={{ marginTop: 16, marginBottom: 8 }}>
                  <button
                    onClick={handleShare}
                    style={{
                      width: "100%", marginBottom: 10,
                      background: shareStatus !== "idle" ? "rgba(74,222,128,0.2)" : "linear-gradient(135deg, #25D366, #128C7E)",
                      border: shareStatus !== "idle" ? "2px solid #4ade80" : "none",
                      borderRadius: 12, padding: "15px", color: "#fff",
                      fontWeight: 900, fontSize: 15, cursor: "pointer",
                      letterSpacing: 0.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      transition: "all 0.2s",
                    }}>
                    {shareStatus === "shared" ? <>✓ Shared!</>
                      : shareStatus === "copied" ? <>✓ Copied to clipboard!</>
                      : <><span style={{ fontSize: 18 }}>📲</span> Share your result</>}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(buildShareText())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      width: "100%", boxSizing: "border-box", marginBottom: 10, padding: "13px",
                      background: "rgba(37,211,102,0.08)", border: "1.5px solid rgba(37,211,102,0.35)",
                      borderRadius: 12, color: "#25D366", fontWeight: 800, fontSize: 14,
                      textDecoration: "none", letterSpacing: 0.5,
                    }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Send on WhatsApp
                  </a>

                  <button onClick={reset} style={{
                    width: "100%", background: "transparent",
                    border: "2px solid rgba(196,160,0,0.4)", borderRadius: 12, padding: "13px",
                    color: "#C4A000", fontWeight: 800, fontSize: 14, cursor: "pointer", letterSpacing: 1,
                  }}>
                    🎰 DRAFT A NEW XI
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}