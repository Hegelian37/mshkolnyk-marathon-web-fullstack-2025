import fs from 'fs';
import { create } from 'xmlbuilder2';
import { parseStringPromise } from 'xml2js';
import { AvengerQuote } from './AvengerQuote.js';
import { Comment } from './Comment.js';

export class ListAvengerQuotes {
    constructor() {
        this.quotes = [];
    }

    addQuote(quote) {
        this.quotes.push(quote);
    }

    async toXML(fileName) {
        const quotesXML = {
            quotes: {
                quote: this.quotes.map(q => ({
                    id: q.id,
                    author: q.author,
                    text: q.quote,
                    photos: { photo: q.photo },
                    publishDate: q.publishDate,
                    comments: {
                        comment: q.comments.map(c => ({
                            date: c.date,
                            text: c.comment
                        }))
                    }
                }))
            }
        };

        const doc = create({ version: '1.0' }).ele(quotesXML);
        const xmlStr = doc.end({ prettyPrint: true });
        fs.writeFileSync(fileName, xmlStr);
    }

    async fromXML(fileName) {
        const xmlContent = fs.readFileSync(fileName, 'utf-8');
        const result = await parseStringPromise(xmlContent);
        const quotesArr = result.quotes.quote;

        this.quotes = quotesArr.map(q => {
            const id = q.id[0];
            const author = q.author[0];
            const text = q.text[0];
            const photos = q.photos[0].photo;
            const publishDate = q.publishDate[0];
            const comments = (q.comments[0].comment || []).map(c => new Comment(c.date[0], c.text[0]));

            return new AvengerQuote(id, author, text, photos, publishDate, comments);
        });
    }
}
