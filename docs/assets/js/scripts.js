
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = searchInput.value.trim();

    if (!username) {
        showMessage("Digite um nome de usuário.");
        return;
    }

    if (!/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
        showMessage("Nome de usuário inválido.");
        return;
    }

    showMessage("Buscando perfil...");

    try {
        const repositoryUrl =
            `https://api.github.com/repos/digitalinnovationone/dio-lab-open-source/contents/community/${encodeURIComponent(username)}.md`;

        const repositoryResponse = await fetch(repositoryUrl);

        if (repositoryResponse.status === 404) {
            showMessage("Perfil não encontrado na comunidade.");
            return;
        }

        if (!repositoryResponse.ok) {
            throw new Error("Erro ao consultar o repositório.");
        }

        const userResponse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!userResponse.ok) {
            throw new Error("Não foi possível carregar os dados do usuário.");
        }

        const user = await userResponse.json();

        displayProfile(user);

    } catch (error) {
        console.error(error);
        showMessage("Não foi possível realizar a busca. Tente novamente.");
    }
});

function displayProfile(user) {
    searchResults.replaceChildren();

    const card = document.createElement("article");
    card.className = "profile-card";

    const avatar = document.createElement("img");
    avatar.src = user.avatar_url;
    avatar.alt = `Foto de perfil de ${user.login}`;

    const name = document.createElement("h3");
    name.textContent = user.name || user.login;

    const username = document.createElement("p");
    username.textContent = `@${user.login}`;

    const bio = document.createElement("p");
    bio.textContent = user.bio || "Este usuário ainda não possui uma descrição.";

    const repositories = document.createElement("p");
    repositories.textContent =
        `Repositórios públicos: ${user.public_repos}`;

    const profileLink = document.createElement("a");
    profileLink.href = user.html_url;
    profileLink.textContent = "Visitar perfil no GitHub";
    profileLink.target = "_blank";
    profileLink.rel = "noopener noreferrer";

    const readmeLink = document.createElement("a");
    readmeLink.href =
        `https://github.com/digitalinnovationone/dio-lab-open-source/blob/main/community/${encodeURIComponent(user.login)}.md`;
    readmeLink.textContent = "Ver README da comunidade";
    readmeLink.target = "_blank";
    readmeLink.rel = "noopener noreferrer";

    card.append(
        avatar,
        name,
        username,
        bio,
        repositories,
        profileLink,
        readmeLink
    );

    searchResults.appendChild(card);
}

function showMessage(message) {
    searchResults.textContent = message;
}
