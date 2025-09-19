import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { AvengerQuote } from './AvengerQuote.js';
import { Comment } from './Comment.js';
import { ListAvengerQuotes } from './ListAvengerQuotes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const FILE_NAME = path.join(__dirname, 'avenger_quote.xml');

// Create initial data
const quote1 = new AvengerQuote(
    1,
    "Tony Stark",
    "I am Iron Man.",
    ["https://i.pinimg.com/736x/6c/56/33/6c5633c415005746736eaacfb15ad454.jpg"],
    "2008-05-02",
    [new Comment("2008-05-03", "Iconic moment!")]
);

const quote2 = new AvengerQuote(
    2,
    "Steve Rogers",
    "I can do this all day.",
    ["https://www.panini.co.uk/media/catalog/product/cache/2d16730310b7945c46ddd1ca513e3c42/g/b/gbcpa001_0.jpg"],
    "2011-07-22",
    [new Comment("2011-07-23", "Such determination.")]
);

const quote3 = new AvengerQuote(
    3,
    "Thor",
    "Bring me Thanos!",
    ["https://b2437959.smushcdn.com/2437959/wp-content/uploads/2022/10/Thor-Love-and-Thunder-30TV-Electrify-1X1-Marvel-Studios-1024x1024.png"],
    "2018-04-27",
    [new Comment("2018-04-28", "Epic!")]
);

const quote4 = new AvengerQuote(
    4,
    "Natasha Romanoff",
    "At some point, we all have to choose.",
    ["https://akm-img-a-in.tosshub.com/indiatoday/images/story/202503/scarlett-johansson-played-black-widow-in-mcu-for-years-photos-getty--marvel-studios-12074523-1x1.jpg"],
    "2021-07-09",
    [new Comment("2021-07-10", "Powerful line.")]
);

const list = new ListAvengerQuotes();
list.addQuote(quote1);
list.addQuote(quote2);
list.addQuote(quote3);
list.addQuote(quote4);

(async () => {
    await list.toXML(FILE_NAME);

    const newList = new ListAvengerQuotes();
    await newList.fromXML(FILE_NAME);

    app.get('/api/data', (req, res) => {
        res.json({
            before: list.quotes,
            after: newList.quotes
        });
    });

    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
})();
