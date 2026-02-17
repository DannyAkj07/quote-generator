const quoteButton = document.querySelector('#quote_btn');
const person = document.querySelector('.person');
const quote = document.querySelector('.quote');

const quotes = [
    {
        quote:`"The only way to do great work is to love what you do."`,
        person: `Steve Jobs`
    },
    {
        quote: '"Do what you can, with what you have, where you are."',
        person: "Theodore Roosevelt"
    },
    {
        quote: '"The journey of a thousand miles begins with one step."',
        person: 'Lao Tzu'
    },
    {
        quote: `"Life is what happens when you are making other plans."`,
        person: `John Lennon`
    },
    {
        quote:'"Success is not final, failure is not fatal: it is the courage to continue that counts"',
        person: 'Winston Churchill'
    },
    {
        quote:'"Life is what happens when you are making other plans."',
        person: 'Theodore Roosevelt'
    },
    {
        quote:'"It always seems impossible until it is done."',
        person: 'Nelson Mandela'
    },
    {
        quote:'"The only thing we have to fear is fear itself"',
        person: 'Franklin D. Roosevelt'
    },
    {
        quote:'"Our greatest glory is not in never falling, but in rising every time we fall."',
        person: 'Confucius'
    },
    {
        quote:'"The only true wisdom is in knowing you know nothing."',
        person: 'Socrates'
    },
    {
        quote:'"Be the change that you wish to see in the world."',
        person: 'Mahatma Gandhi'
    },
    {
        quote:'"Spread love everywhere you go. Let no one ever come to you without leaving happier."',
        person: 'Mother Teresa'
    },
    {
        quote:'"Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that."',
        person: 'Martin Luther King Jr.'
    },
    {
        quote:'"To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment."',
        person: 'Ralph Waldo Emerson'
    },
    {
        quote:'"The best way to predict the future is to invent it."',
        person: 'Alan Kay'
    },
    {
        quote:`"Whether you think you can or you think you can’t, you’re right."`,
        person: 'Henry Ford'
    },
    {
        quote:`"I have not failed. I just found 10,000 ways that won't work."`,
        person: 'Thomas Edison'
    },
    {
        quote:`"Don't judge each day by the harvest you reap but by the seeds that you plant."`,
        person: 'Robert Louis Stevenson'
    },
    {
        quote:`"Innovation distinguishes between a leader and a follower."`,
        person: 'Steve Jobs'
    },
];

quoteButton.addEventListener('click', function(){
    let random = Math.floor(Math.random() * quotes.length);

    quote.innerText = quotes[random].quote;
    person.innerText = quotes[random].person;
})
