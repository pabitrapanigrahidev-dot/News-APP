const API_KEY = "pub_6b02c491285c493ea8ecc1a0c56f3360";

const container = document.getElementById("newsContainer");

async function getNews(keyword = "technology") {

    container.innerHTML = "<h2>Loading...</h2>";

    const url = `https://newsdata.io/api/1/latest?apikey=${API_KEY}&q=${keyword}&language=en`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        container.innerHTML="";

        if(!data.results){
            container.innerHTML="<h2>No News Found</h2>";
            return;
        }

        data.results.forEach(news=>{

            const image = news.image_url ||
            "https://via.placeholder.com/400x200?text=No+Image";

            container.innerHTML += `
            <div class="card">

                <img src="${image}" alt="news">

                <div class="card-content">

                <h3>${news.title}</h3>

                <p>${news.description || "No Description Available"}</p>

                <a href="${news.link}" target="_blank">Read More</a>

                </div>

            </div>
            `;

        });

    }

    catch(error){
        container.innerHTML="<h2>Error Loading News</h2>";
        console.log(error);
    }

}

function searchNews(){

    const keyword=document.getElementById("searchInput").value;

    if(keyword===""){
        alert("Please enter search text");
        return;
    }

    getNews(keyword);

}

getNews();