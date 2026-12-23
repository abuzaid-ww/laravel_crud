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

// ===========================================================================

// API request practice using Fetch API

const httpLabApiUrl = "https://jsonplaceholder.typicode.com/posts";
const httpLabOutput = document.getElementById("httpLabOutput");

// Common function to handle API requests
async function httpLabRequest(method, url, body = null) {
  try {
    httpLabOutput.textContent = "Loading...";

    const httpLabOptions = {
      method: method,
      headers: {
        Accept: "application/json",
      },
    };

    // Add headers and body when sending data
    if (body !== null) {
      httpLabOptions.headers["Content-Type"] = "application/json";
      httpLabOptions.body = JSON.stringify(body);
    }

    const httpLabResponse = await fetch(url, httpLabOptions);

    // Check HTTP response status
    if (!httpLabResponse.ok) {
      throw new Error(`HTTP Error: ${httpLabResponse.status}`);
    }

    // Read response data
    const httpLabData = httpLabResponse.status === 204 ? null : await httpLabResponse.json();

    const httpLabResult = {
      status: httpLabResponse.status,
      success: httpLabResponse.ok,
      data: httpLabData,
    };

    httpLabOutput.textContent = JSON.stringify(httpLabResult, null, 2);
  } catch (httpLabError) {
    httpLabOutput.textContent = httpLabError.message;
  }
}

// GET - Retrieve posts
document.getElementById("httpLabGetBtn").addEventListener("click", () => {
  httpLabRequest("GET", httpLabApiUrl + "/1");
});

// POST - Create a new post
document.getElementById("httpLabPostBtn").addEventListener("click", () => {
  httpLabRequest("POST", httpLabApiUrl, {
    title: "My New Post",
    body: "Learning API integration",
    userId: 1,
  });
});

// PUT - Replace complete post data
document.getElementById("httpLabPutBtn").addEventListener("click", () => {
  httpLabRequest("PUT", httpLabApiUrl + "/1", {
    title: "Updated Post",
    body: "Complete post data updated",
    userId: 1,
  });
});

// PATCH - Update selected fields
document.getElementById("httpLabPatchBtn").addEventListener("click", () => {
  httpLabRequest("PATCH", httpLabApiUrl + "/1", {
    title: "Only Title Updated",
  });
});

// DELETE - Delete a post
document.getElementById("httpLabDeleteBtn").addEventListener("click", () => {
  httpLabRequest("DELETE", httpLabApiUrl + "/4");
});

// ============================================
// Login and receive authentication token

const authLoginBtn = document.getElementById("authLoginBtn");

authLoginBtn.addEventListener("click", async function () {
  const authUsername = document.getElementById("authUsername").value;
  const authPassword = document.getElementById("authPassword").value;
  const authMessage = document.getElementById("authMessage");

  try {
    const authResponse = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: authUsername,
        password: authPassword,
      }),
    });

    if (!authResponse.ok) {
      throw new Error("Invalid login credentials");
    }

    const authData = await authResponse.json();

    // Store access token for practice
    localStorage.setItem("authAccessToken", authData.accessToken);

    authMessage.textContent = "Login successful!";

    console.log("authData: ", authData);
    console.log("authAccessToken: ", authData.accessToken);
  } catch (authError) {
    authMessage.textContent = authError.message;
    console.error("authError: ", authError);
  }
});

// ============================================================
// Fetch protected user profile using access token

const authProfileBtn = document.getElementById("authProfileBtn");

authProfileBtn.addEventListener("click", async function () {
  const authAccessToken = localStorage.getItem("authAccessToken");
  const authProfileResult = document.getElementById("authProfileResult");

  if (!authAccessToken) {
    authProfileResult.textContent = "Please login first.";
    return;
  }

  try {
    const authProfileResponse = await fetch("https://dummyjson.com/auth/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authAccessToken}`,
      },
    });

    if (!authProfileResponse.ok) {
      throw new Error("Unable to fetch protected profile");
    }

    const authProfileData = await authProfileResponse.json();

    authProfileResult.textContent = JSON.stringify(authProfileData, null, 2);

    console.log("authProfileData: ", authProfileData);
  } catch (authProfileError) {
    authProfileResult.textContent = authProfileError.message;
    console.error("authProfileError: ", authProfileError);
  }
});

// Logout and clear stored authentication token

function authLogout() {

    localStorage.removeItem("authAccessToken");

    console.log("authLogout: ", "User logged out successfully");
}
// ============================================================
// ============================================================
// ============================================================
// ============================================================
// ============================================================
// ============================================================
// ============================================================
