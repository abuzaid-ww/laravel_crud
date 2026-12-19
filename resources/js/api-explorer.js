// API Explorer - Fetch posts, search, and manage favourites

const apiExplorerPostsContainer = document.getElementById("apiExplorerPosts");
const apiExplorerLoadButton = document.getElementById("apiExplorerLoadBtn");
const apiExplorerSearchInput = document.getElementById("apiExplorerSearch");
const apiExplorerFilterSelect = document.getElementById("apiExplorerFilter");
const apiExplorerMessageBox = document.getElementById("apiExplorerMessage");

const apiExplorerApiUrl = "https://jsonplaceholder.typicode.com/posts";
const apiExplorerStorageKey = "apiExplorerFavouritePosts";

let apiExplorerPostsData = [];
let apiExplorerFavouriteIds = JSON.parse(localStorage.getItem(apiExplorerStorageKey)) || [];

// Fetch posts from API
async function apiExplorerFetchPosts() {
  apiExplorerMessageBox.textContent = "Loading posts...";

  try {
    const apiExplorerResponse = await fetch(apiExplorerApiUrl);

    if (!apiExplorerResponse.ok) {
      throw new Error("Unable to fetch posts.");
    }

    apiExplorerPostsData = await apiExplorerResponse.json();

    apiExplorerRenderPosts();

    apiExplorerMessageBox.textContent = "";
  } catch (apiExplorerError) {
    apiExplorerMessageBox.textContent = apiExplorerError.message;
  }
}

// Display posts in the DOM
function apiExplorerRenderPosts() {
  apiExplorerPostsContainer.innerHTML = "";

  const apiExplorerSearchTerm = apiExplorerSearchInput.value.toLowerCase();
  const apiExplorerFilterValue = apiExplorerFilterSelect.value;

  const apiExplorerFilteredPosts = apiExplorerPostsData.filter((apiExplorerPost) => {
    const apiExplorerMatchesSearch =
      apiExplorerPost.title.toLowerCase().includes(apiExplorerSearchTerm) || apiExplorerPost.body.toLowerCase().includes(apiExplorerSearchTerm);

    const apiExplorerMatchesFavourite = apiExplorerFilterValue === "all" || apiExplorerFavouriteIds.includes(apiExplorerPost.id);

    return apiExplorerMatchesSearch && apiExplorerMatchesFavourite;
  });

  if (apiExplorerFilteredPosts.length === 0) {
    apiExplorerPostsContainer.textContent = "No posts found.";
    return;
  }

  apiExplorerFilteredPosts.forEach((apiExplorerPost) => {
    const apiExplorerIsFavourite = apiExplorerFavouriteIds.includes(apiExplorerPost.id);

    const apiExplorerColumn = document.createElement("div");
    apiExplorerColumn.className = "col-md-6 col-lg-4";

    const apiExplorerCard = document.createElement("div");
    apiExplorerCard.className = "card shadow-sm";

    const apiExplorerCardBody = document.createElement("div");
    apiExplorerCardBody.className = "card-body api-explorer-card-body";

    const apiExplorerTitle = document.createElement("h5");
    apiExplorerTitle.className = "card-title api-explorer-card-title";
    apiExplorerTitle.textContent = apiExplorerPost.title;

    const apiExplorerDescription = document.createElement("p");
    apiExplorerDescription.className = "card-text text-muted";
    apiExplorerDescription.textContent = apiExplorerPost.body;

    const apiExplorerFavouriteButton = document.createElement("button");
    apiExplorerFavouriteButton.className = apiExplorerIsFavourite ? "btn btn-danger btn-sm" : "btn btn-outline-primary btn-sm";

    apiExplorerFavouriteButton.dataset.postId = apiExplorerPost.id;
    apiExplorerFavouriteButton.textContent = apiExplorerIsFavourite ? "Remove Favourite" : "Add Favourite";

    apiExplorerCardBody.append(apiExplorerTitle, apiExplorerDescription, apiExplorerFavouriteButton);

    apiExplorerCard.appendChild(apiExplorerCardBody);
    apiExplorerColumn.appendChild(apiExplorerCard);
    apiExplorerPostsContainer.appendChild(apiExplorerColumn);
  });
}

// Save favourites in LocalStorage
function apiExplorerSaveFavourites() {
  localStorage.setItem(apiExplorerStorageKey, JSON.stringify(apiExplorerFavouriteIds));
}

// Handle favourite button clicks using event delegation
apiExplorerPostsContainer.addEventListener("click", (apiExplorerEvent) => {
  if (!apiExplorerEvent.target.matches("[data-post-id]")) {
    return;
  }

  const apiExplorerSelectedId = Number(apiExplorerEvent.target.dataset.postId);

  if (apiExplorerFavouriteIds.includes(apiExplorerSelectedId)) {
    apiExplorerFavouriteIds = apiExplorerFavouriteIds.filter((apiExplorerId) => apiExplorerId !== apiExplorerSelectedId);
  } else {
    apiExplorerFavouriteIds.push(apiExplorerSelectedId);
  }

  apiExplorerSaveFavourites();
  apiExplorerRenderPosts();
});

// Search posts
apiExplorerSearchInput.addEventListener("input", apiExplorerRenderPosts);

// Filter posts
apiExplorerFilterSelect.addEventListener("change", apiExplorerRenderPosts);

// Reload posts
apiExplorerLoadButton.addEventListener("click", apiExplorerFetchPosts);

// Initial API call
apiExplorerFetchPosts();
