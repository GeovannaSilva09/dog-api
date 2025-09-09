'use strict'

async function buscarImagens (raca) {
   const url = `https://dog.ceo/api/breed/${raca}/images`
   const response = await fetch(url)
   const imagens = await response.json()
   console.log (imagens.message)
   return imagens.message
}

// Nova função para exibir as imagens na página
function exibirImagens(urlsImagens) {
    // 1. Seleciona o contêiner da galeria usando o ID
    const galeria = document.getElementById('galeria-racas');

    // 2. Loop através de cada URL no array
    urlsImagens.forEach(url => {
        // 3. Cria um novo elemento de imagem
        const imagemElemento = document.createElement('img');

        // 4. Define o atributo 'src' da imagem com a URL
        imagemElemento.src = url;

        // adiciona uma classe  
        imagemElemento.classList.add('fotos');

        // 5. Adiciona o novo elemento de imagem ao contêiner da galeria no HTML
        galeria.appendChild(imagemElemento);
    });
}

// Função principal para coordenar tudo
async function carregarGaleria(raca) {
    try {
        // Awaits a busca das imagens da API
        const urls = await buscarImagens(raca);

        // Se a busca for bem-sucedida, exibe as imagens na página
        exibirImagens(urls);

    } catch (error) {
        // Se algo der errado (ex: erro de rede, raça não encontrada), mostra um erro
        console.error('Falha ao carregar as imagens:', error);
    }
}

const searchInput = document.getElementById(pesquisa)




// Chama a função principal para iniciar o processo
carregarGaleria('poodle');


