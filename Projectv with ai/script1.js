document.querySelector('.btn').addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
});

async function getBookmarks() {
    try {
        const res = await fetch('http://localhost:5000/bookmarks');
        const data = await res.json();
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}

getBookmarks();

// npm install -g json-server


// json-server --watch db.json --port 3000

