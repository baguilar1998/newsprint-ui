const met = "The Metropolitan Museum of Art";

export const pictures = {
  wave: { alt: "A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance.", credit: `Katsushika Hokusai, ${met}` },
  "rain-bridge": { alt: "People under hats and umbrellas hurry across a wooden bridge in heavy rain.", credit: `Utagawa Hiroshige, ${met}` },
  poster: { alt: "A man in a black hat, black cape and red scarf, seen from behind, looking left.", credit: `Henri de Toulouse-Lautrec, ${met}` },
  bouquet: { alt: "Loose, bright flowers in a tall blue vase against a soft brown background.", credit: `Odilon Redon, ${met}` },
  quilt: { alt: "A quilt of hundreds of small hexagons, with a dark flower shape at its centre.", credit: `Elizabeth Van Horne Clarkson, ${met}` },
  cake: { alt: "A cut cake with white icing on a plate, with grapes, raisins and a glass of wine.", credit: `Raphaelle Peale, ${met}` },
  "horse-fair": { alt: "Men lead and ride powerful horses in a circle at a busy market.", credit: `Rosa Bonheur, ${met}` },
  staircase: { alt: "A leaning timber stair tower on the outside of an old stone house.", credit: `Henri-Jean-Louis Le Secq, ${met}` },
  algae: { alt: "A deep blue title page with white handwriting: Photographs of British Algae.", credit: `Anna Atkins, ${met}` },
  apples: { alt: "Red and yellow apples on a rough grey-blue surface.", credit: `Paul Cézanne, ${met}` },
  margarita: { alt: "A margarita on ice in a tall glass with a salted rim.", credit: "El Nuevo Doge, CC0" },
};

export const article = {
  category: "Printmaking",
  title: "The blue that came from Berlin",
  summary: "Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before.",
  author: "Ines Calloway",
  authorNote: "Ines Calloway writes about paper, pigment and print.",
  date: "18 December 2026",
  length: "6 minute read",
  picture: "wave",
  caption: "Under the Wave off Kanagawa, about 1830 to 1832.",
  body: [
    ["p", "Look at the wave for long enough and you stop seeing water. You see blue: a deep, slightly green blue, laid down in two or three strengths, with the paper left bare for foam. It is so much a part of the picture that it is easy to forget how new it was."],
    ["p", "The pigment is <a href=\"#\">Prussian blue</a>. It was first made by accident in Berlin, in the early years of the eighteenth century, by a colour maker who was trying to produce a red. It was stronger than indigo and far cheaper than the blue ground from lapis lazuli."],
    ["h", "A colour that kept its strength"],
    ["p", "Japanese printers already had blues. Dayflower gave a soft, clear tone that light and damp soon spoiled. Indigo lasted longer, but it was hard to print in a deep and even layer. The imported pigment did both jobs. It held its strength, and it could be thinned to a pale wash without turning grey."],
    ["p", "Small amounts had reached Japan during the 1700s. By about 1830 the price had fallen far enough for publishers of popular prints to use it freely. One of them, Nishimuraya Yohachi, built a whole series around it, and gave the job to an artist who was then about seventy."],
    ["q", "The blue is what made the distance possible."],
    ["p", "That series was <i>Thirty-six Views of Mount Fuji</i>. In <a href=\"#\">the Great Wave</a>, as the print is usually known, the darkest blue sits in the hollow of the wave and the lightest runs along its back. Between them is the mountain, tiny and still. The blue is what made the distance possible."],
    ["f", "rain-bridge", "Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857. The rain is printed as fine dark lines over a river of graded blue."],
    ["h", "After the wave"],
    ["p", "Others followed quickly. Utagawa Hiroshige used the same pigment for rivers, evening skies and rain. His printers often wiped the colour across the damp block by hand, so that one sheet could hold a whole change of weather. No two copies fade in quite the same way."],
    ["p", "The trade ran the other way too. When these prints reached Europe in numbers, later in the century, painters in Paris collected them for their flat colour and their cut-off views. Few of those painters would have known that the blue had set out from their own side of the world."],
  ],
};

export const artwork = {
  title: "Aristide Bruant, at His Cabaret",
  artist: "Henri de Toulouse-Lautrec",
  life: "French, 1864–1901",
  date: "1893",
  picture: "poster",
  text: [
    "Aristide Bruant sang in his own cabaret in Montmartre, and was known for insulting the customers between songs. For the posters he went to his friend Toulouse-Lautrec.",
    "Lautrec reduced him to a hat, a cape and a red scarf. The cape is one flat shape that fills almost half the sheet, and the face is a few quick lines. From across a street you would know him at once.",
  ],
  facts: [
    ["Date", "1893"],
    ["Medium", "Lithograph printed in four colours, on machine wove paper"],
    ["Size", "138 × 99 cm"],
    ["Collection", met],
    ["Credit", "Harris Brisbane Dick Fund, 1932"],
    ["Number", "32.88.17"],
  ],
  related: [
    { picture: "wave", title: "Under the Wave off Kanagawa", artist: "Katsushika Hokusai", date: "about 1830–32" },
    { picture: "bouquet", title: "Bouquet of Flowers", artist: "Odilon Redon", date: "about 1900–05" },
    { picture: "rain-bridge", title: "Sudden Shower over Shin-Ōhashi Bridge", artist: "Utagawa Hiroshige", date: "1857" },
    { picture: "apples", title: "Apples", artist: "Paul Cézanne", date: "1878–79" },
  ],
};

export const front = {
  stories: [
    { category: "Textiles", title: "Cut, fold, stitch, repeat", summary: "Elizabeth Van Horne Clarkson pieced hundreds of cotton hexagons into one quilt. Up close, it is hundreds of small decisions.", author: "Tomas Adeyemi", date: "17 December", picture: "quilt" },
    { category: "Painting", title: "Rosa Bonheur goes to market", summary: "For a year and a half she drew the horses of Paris twice a week, dressed as a man so that nobody would bother her.", author: "Hanna Lindqvist", date: "16 December", picture: "horse-fair" },
    { category: "Photography", title: "A crooked stair in Chartres", summary: "In 1852 Henri Le Secq pointed his camera away from the cathedral.", author: "Marc Oyelaran", date: "15 December", picture: "staircase" },
    { category: "Books", title: "The first photobook was about seaweed", summary: "Anna Atkins had a problem that drawing could not solve.", author: "Ines Calloway", date: "12 December", picture: "algae" },
    { category: "Painting", title: "Apples, and nothing else", summary: "Cézanne left out the table, the room and the time of day.", author: "Ruth Abara", date: "11 December", picture: "apples" },
  ],
  opinion: { category: "Opinion", title: "Stop apologising for the small painting", summary: "A picture you can hold in two hands asks for more of your time, not less.", author: "Ruth Abara", date: "14 December", picture: "cake" },
  short: [
    { category: "Printmaking", title: "What the number under a print really tells you", author: "Marc Oyelaran" },
    { category: "Textiles", title: "The mill that still weaves by the inch", author: "Tomas Adeyemi" },
    { category: "Books", title: "Letters: in defence of the footnote", author: "Our readers" },
  ],
  shows: [
    { title: "Paper Weather", place: "Harbour Print Room, Bristol", until: "Until 28 February" },
    { title: "Everything but the Frame", place: "Kiln Street Gallery, Chicago", until: "Until 7 March" },
    { title: "Slow Looms", place: "Museum of Work, Norrköping", until: "Opens 16 January" },
  ],
};

export const recipe = {
  title: "Margarita de la Casa",
  category: "Tequila",
  line: "The house pour. Salt optional, joy mandatory.",
  author: "Sol Reyes",
  rating: "4.8",
  ratings: "from 6 ratings",
  saves: "388 saves",
  picture: "margarita",
  shelf: "You have Espolòn Blanco and Cointreau for this. You also need: fresh lime juice, agave nectar.",
  measures: [
    ["2", "oz", "60", "Blanco tequila", "You have Espolòn Blanco"],
    ["1", "oz", "30", "Fresh lime juice", ""],
    ["¾", "oz", "22.5", "Cointreau", "You have Cointreau"],
    ["¼", "oz", "7.5", "Agave nectar", ""],
  ],
  steps: ["Shake all ingredients with ice.", "Strain over fresh ice in a salt-rimmed glass."],
  facts: [["Glass", "Rocks"], ["Garnish", "Lime wheel and flaky salt"], ["Strength", "23% ABV"], ["Skill", "Easy"]],
  notes: "Blanco tequila, fresh lime, and a whisper of agave. No sour mix, no shortcuts.",
  reviews: [
    ["Dev", "5", "Made four. Then made four more. The agave is right at a quarter, do not go higher.", "2 days ago"],
    ["Mira", "5", "I came for the salt and stayed for the lime.", "1 week ago"],
    ["Juno", "4", "Lovely, but I would take the Cointreau down a touch.", "3 weeks ago"],
  ],
  more: [
    { title: "Oaxaca Old Fashioned", category: "Mezcal", line: "An old fashioned that went to the desert.", author: "Sol Reyes", rating: "4.6", saves: "211 saves", mix: "1½ oz reposado tequila, ½ oz mezcal, 1 barspoon agave nectar, 2 dashes Angostura bitters" },
    { title: "Paper Plane", category: "Whiskey", line: "Equal parts, no regrets.", author: "Mira Castellano", rating: "4.5", saves: "463 saves", mix: "¾ oz each of bourbon, Aperol, Amaro Nonino, fresh lemon juice" },
    { title: "Garden Gimlet", category: "Gin", line: "Like biting into a cucumber on a hot day.", author: "Mira Castellano", rating: "4.3", saves: "290 saves", mix: "2 oz gin, ¾ oz fresh lime juice, ¾ oz simple syrup, 3 slices cucumber, 4 leaves basil" },
  ],
};
