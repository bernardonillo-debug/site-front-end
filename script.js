// Base de dados com os carros e suas especificações
const carros = [
    {
        id: 1,
        marca: "chevrolet",
        modelo: "Onix LTZ 1.0 Turbo",
        descricao: "O Onix é um dos carros mais vendidos do Brasil, reconhecido por sua tecnologia, conectividade e excelente custo-benefício.",
        motor: "1.0 Turbo Flex - 116 cv",
        transmissão: "Automática de 6 velocidades",
        consumo: "11,9 km/l (Cidade) / 15,1 km/l (Estrada)",
        ano: "2026",
        imagem: "https://unsplash.com"
    },
    {
        id: 2,
        marca: "volkswagen",
        modelo: "Polo Highline 170 TSI",
        descricao: "O novo Polo hatch chegou com visual renovado, painel digital de série e muita segurança, elevando o padrão do segmento.",
        motor: "1.0 TSI - 116 cv",
        transmissão: "Automática de 6 velocidades",
        consumo: "11,6 km/l (Cidade) / 14,1 km/l (Estrada)",
        ano: "2026",
        imagem: "https://unsplash.com"
    },
    {
        id: 3,
        marca: "fiat",
        modelo: "Fastback Impetus Turbo",
        descricao: "O SUV cupê da Fiat que mistura design esportivo, posição de dirigir elevada e um porta-malas espaçoso.",
        motor: "1.3 Turbo Flex - 185 cv",
        transmissão: "Automática de 6 velocidades",
        consumo: "10,2 km/l (Cidade) / 12,6 km/l (Estrada)",
        ano: "2026",
        imagem: "https://unsplash.com"
    },
    {
        id: 4,
        marca: "chevrolet",
        modelo: "Tracker Premier 1.2 Turbo",
        descricao: "Um SUV compacto muito completo, oferecendo alto nível de conforto, teto solar panorâmico e pacote de segurança avançado.",
        motor: "1.2 Turbo Flex - 133 cv",
        transmissão: "Automática de 6 velocidades",
        consumo: "10,8 km/l (Cidade) / 13,0 km/l (Estrada)",
        ano: "2026",
        imagem: "https://unsplash.com"
    },
    {
        id: 5,
        marca: "volkswagen",
        modelo: "Virtus Comfortline 200 TSI",
        descricao: "O sedan premium da Volkswagen ideal para famílias, unindo sofisticação, amplo espaço interno e motorização ágil.",
        motor: "1.0 TSI - 128 cv",
        transmissão: "Automática de 6 velocidades",
        consumo: "11,2 km/l (Cidade) / 14,6 km/l (Estrada)",
        ano: "2026",
        imagem: "https://unsplash.com"
    }
];

// Função para renderizar os carros na página
function renderCars(listaCarros) {
    const container = document.getElementById('car-container');
    container.innerHTML = ''; // Limpa o container

    listaCarros.forEach(carro => {
        const card = document.createElement('div');
        card.className = `car-card ${carro.marca}`;
        
        card.innerHTML = `
            <img class="car-img" src="${carro.imagem}" alt="${carro.modelo}">
            <div class="car-info">
                <h2>${carro.modelo}</h2>
                <p><strong>Descrição:</strong> ${carro.descricao}</p>
            </div>
            <div class="specs">
                <strong>Ficha Técnica (${carro.ano}):</strong>
                <ul>
                    <li><strong>Motor:</strong> ${carro.motor}</li>
                    <li><strong>Transmissão:</strong> ${carro.transmissão}</li>
                    <li><strong>Consumo Médio:</strong> ${carro.consumo}</li>
                </ul>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Função para filtrar os carros com base no select
function filterCars() {
    const selectedBrand = document.getElementById('brand-filter').value;
    
    if (selectedBrand === 'todas') {
        renderCars(carros);
    } else {
        const filtered = carros.filter(carro => carro.marca === selectedBrand);
        renderCars(filtered);
    }
}

// Renderiza todos os carros ao carregar a página
window.onload = () => renderCars(carros);
