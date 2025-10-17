var quote = [
    "The best way to get started is to quit talking and begin doing. ",
    " So many books, so little time.",
    "Don’t let yesterday take up too much of today.",
    "If you tell the truth, you dont have to remember anything.",


    " To live is the rarest thing in the world. Most people exist, that is all.     ",
    "A friend is someone who knows all about you and still loves you."


];

var author = [
    "Walt Disney",
    "Frank Zappa",
    "Will Rogers",
    "Mark Twain",
    "Oscar Wilde",
    "Elbert Hubbard"


];
function generateQuote()
{
    var randomNumber = Math.floor(Math.random() * quote.length);
    document.getElementById('quoteOutput').innerHTML = '"'+ quote[randomNumber] +'"';
 
    document.getElementById('authorOutput').innerHTML ='--'+  author[randomNumber];
}