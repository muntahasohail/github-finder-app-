const usernameInput = document.getElementById("username");
const searchBtn = document.getElementById("searchBtn");
const profileContainer = document.getElementById("profile-container");

async function getUser() {
  const username = usernameInput.value.trim();

  if (!username) {
    alert("Please enter a username");
    return;
  }

  profileContainer.innerHTML = "<div class='loading'><div class='spinner'></div><p>Loading profile...</p></div>";

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}`
    );

    if (!response.ok) {
      throw new Error("User not found");
    }

    const user = await response.json();

    profileContainer.innerHTML = `
      <div class="profile-card">
          <img src="${user.avatar_url}" alt="${user.login}">
          
          <div class="profile-info">
              <h2>${user.name || "No Name"}</h2>
              <p><strong>@${user.login}</strong></p>
              <p>${user.bio || "No bio available"}</p>

              <div class="stats">
                  <div class="stat">
                      <h3>${user.public_repos}</h3>
                      <p>Repos</p>
                  </div>

                  <div class="stat">
                      <h3>${user.followers}</h3>
                      <p>Followers</p>
                  </div>

                  <div class="stat">
                      <h3>${user.following}</h3>
                      <p>Following</p>
                  </div>
              </div>

              <a
                href="${user.html_url}"
                target="_blank"
                class="profile-link"
              >
                View Profile
              </a>
          </div>
      </div>
    `;
  } catch (error) {
    profileContainer.innerHTML = `
      <div class="error">
        User not found ❌
      </div>
    `;
  }
}

searchBtn.addEventListener("click", getUser);

usernameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getUser();
  }
});