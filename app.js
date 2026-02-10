const GITHUB_USER = "sam777share"; 
async function cargarPortafolio() {
    try {
        const resUser = await fetch(`https://api.github.com/users/${GITHUB_USER}`);
        const user = await resUser.json();
        renderPerfil(user);

        const params = "sort=updated&per_page=6&type=owner&direction=desc";
        const resRepos = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?${params}`);
        const repos = await resRepos.json();
        renderRepos(repos);

        const resFollowers = await fetch(`https://api.github.com/users/${GITHUB_USER}/followers?per_page=5`);
        const followers = await resFollowers.json();
        renderFollowers(followers);

    } catch (error) {
        console.error("Error al consumir la API de GitHub:", error);
    }
}

function renderPerfil(user) {
    const header = document.getElementById('header-perfil');
    header.innerHTML = `
        <img src="${user.avatar_url}" alt="Foto de perfil" class="avatar">
        <div class="user-data">
            <h1>${user.name || user.login}</h1>
            <p class="bio">${user.bio || ' Soy Nestor Morales Alvarado estudiante universitario de Ingeniería en Sistemas Computacionales cursando el 5 cuatrimestre de la carrerra en la UTHH'}</p>
            <p class="location"> ${user.location || 'Huejutla de Reyes Hidalgo'}</p>
        </div>
    `;
}

function renderRepos(repos) {
    const grid = document.getElementById('repos-grid');
    grid.innerHTML = repos.map(repo => `
        <div class="card">
            <h3>${repo.name}</h3>
            <p>${repo.description || 'Este proyecto no cuenta con descripción.'}</p>
            <div class="card-footer">
                <span class="badge">🛠 ${repo.language || 'Code'}</span>
                <a href="${repo.html_url}" target="_blank" class="edit-btn">Ver código</a>
            </div>
        </div>
    `).join('');
}

function renderFollowers(followers) {
    const list = document.getElementById('followers-list');
    if (followers.length === 0) {
        list.innerHTML = '<p>Aún no hay seguidores.</p>';
        return;
    }
    list.innerHTML = followers.map(f => `
        <a href="${f.html_url}" target="_blank">
            <img src="${f.avatar_url}" title="${f.login}" class="follower-avatar">
        </a>
    `).join('');
}

cargarPortafolio();