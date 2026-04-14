function loadRecommended() {
    let html = "";

    videos.forEach((v, i) => {
        if (i != index) {
            html += `
            <div class="rec-card" onclick="goVideo(${i})">
                <img src="${v.thumbnail}">
                <div class="rec-content">${v.title}</div>
            </div>
            `;
        }
    });

    document.getElementById("recommended").innerHTML = html;
}

function goVideo(i) {
    localStorage.setItem("currentVideo", i);
    location.reload();
}

loadRecommended();
// OPEN/CLOSE
function openUpload() {
    document.getElementById("uploadBox").style.display = "block";
}

function closeUpload() {
    document.getElementById("uploadBox").style.display = "none";
}

// UPLOAD FUNCTION
function uploadVideo() {
    let title = document.getElementById("videoTitle").value;
    let file = document.getElementById("videoFile").files[0];

    if (!title || !file) {
        alert("Enter title and select video");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e) {
        let videoURL = e.target.result;

        let newVideo = {
            title: title,
            views: 0,
            likes: 0,
            thumbnail: "https://via.placeholder.com/300x150?text=Video",
            video: videoURL
        };

        videos.push(newVideo);
        localStorage.setItem("videosData", JSON.stringify(videos));

        closeUpload();
        loadAll();
        loadTrending();
    };

    reader.readAsDataURL(file);
}