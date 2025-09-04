import uuid4 from "uuid4";

let posts = []

class User {
    constructor(username) {
        this.id = uuid4();
        this.username = username;
        this.posts = []
    }

    createPost (title, constructor) {
        const post = new Post (title, content)
        posts.push(post)
        this.post.push(post.id)
    }
}

class Post {
    constructor(title, content) {
        this.id = uuid4();
        this.title = title;
        this.content = content;
        
    }
}

let pages = 0
let currPage = 0
let  postPerPage = 5
async function getPosts(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    let data = await response.json()
    posts = data
    pages = Math.floor(data.length / postPerPage)
}

function renderPagination(){
    let pagination = document.querySelector(".pagination");
    pagination.innerHTML = ""

    for (let i = 1; i <= pages; i++){
        if (i - 1  == currPage){
            pagination.innerHTML += `
                <div class="active">${i}</div>
            `
        }
        else{
            pagination.innerHTML += `
                <div>${i}</div>
            `
        }
    }

    let pageBtns = document.querySelectorAll(".pagination>div")
    pageBtns.forEach((btn, i) => {
        btn.addEventListener("click", (e)=>{
            e.preventDefault()

            currPage = i
            renderPage()
        })
    })
}

function renderPosts(currPage = 0, postPerPage = 10){
    let postList = document.querySelector("#post-list")
    postList.innerHTML = ""
    for (let i = currPage * postPerPage; i < (currPage + 1) * postPerPage; i++){
        let post = posts[i]
        postList.innerHTML += `
        <li class="postCard" data-id='${post.id}'>
            <div class="postCard-content">
            <h2 class="postCard-title">${post.title}</h2>
            <p class="postCard-text">${post.body}</p>
            </div>
        </li>
        `
    }
}
function renderPage(){
    renderPosts(currPage, postPerPage)
    renderPagination()
}
async function start(){
    await getPosts()
    renderPage()
    
}

start()