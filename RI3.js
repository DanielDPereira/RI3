class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    // Métodos para caixa alta e baixa
    getDddMaiusculo() { return String(this.ddd).toUpperCase(); }
    getDddMinusculo() { return String(this.ddd).toLowerCase(); }
    
    getNumeroMaiusculo() { return String(this.numero).toUpperCase(); }
    getNumeroMinusculo() { return String(this.numero).toLowerCase(); }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    // Métodos para caixa alta e baixa
    getEstadoMaiusculo() { return String(this.estado).toUpperCase(); }
    getEstadoMinusculo() { return String(this.estado).toLowerCase(); }

    getCidadeMaiusculo() { return String(this.cidade).toUpperCase(); }
    getCidadeMinusculo() { return String(this.cidade).toLowerCase(); }

    getRuaMaiusculo() { return String(this.rua).toUpperCase(); }
    getRuaMinusculo() { return String(this.rua).toLowerCase(); }

    getNumeroMaiusculo() { return String(this.numero).toUpperCase(); }
    getNumeroMinusculo() { return String(this.numero).toLowerCase(); }
}

class Cliente {
    #cpf;

    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }

    // Get do atributo privado
    get cpf() { return this.#cpf; }

    // Métodos para caixa alta e baixa
    getNomeMaiusculo() { return String(this.nome).toUpperCase(); }
    getNomeMinusculo() { return String(this.nome).toLowerCase(); }

    getCpfMaiusculo() { return String(this.#cpf).toUpperCase(); }
    getCpfMinusculo() { return String(this.#cpf).toLowerCase(); }
}

class Empresa {
    #cnpj;

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    // Get do atributo privado
    get cnpj() { return this.#cnpj; }

    // Métodos para caixa alta e baixa
    getRazaoSocialMaiusculo() { return String(this.razaoSocial).toUpperCase(); }
    getRazaoSocialMinusculo() { return String(this.razaoSocial).toLowerCase(); }

    getNomeFantasiaMaiusculo() { return String(this.nomeFantasia).toUpperCase(); }
    getNomeFantasiaMinusculo() { return String(this.nomeFantasia).toLowerCase(); }

    getCnpjMaiusculo() { return String(this.#cnpj).toUpperCase(); }
    getCnpjMinusculo() { return String(this.#cnpj).toLowerCase(); }

    // Método de descrição
    detalhe() {
        let desc = `Razão Social: ${this.razaoSocial}\n`;
        desc += `Nome fantasia: ${this.nomeFantasia}\n`;
        
        for (let cliente of this.clientes) {
            desc += `Nome: ${cliente.nome}\n`;
            desc += `Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`;
            for (let tel of cliente.telefones) {
                desc += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            }
        }
        return desc.trimEnd();
    }
}

// ==========================================
// Testes e criação dos objetos (Parte 2 e 3)
// ==========================================

// 1. Criar endereço e empresa com 2 telefones
const enderecoEmpresa = new Endereco("SP", "São Paulo", "Av Paulista", "1000");
const empresa = new Empresa("ABC LTDA", "Mercado Online", "12.345.678/0001-90", enderecoEmpresa);

empresa.telefones.add(new Telefone("11", "33333333"));
empresa.telefones.add(new Telefone("11", "44444444"));

// 2. Criar 5 clientes usando um loop for
const dadosClientes = [
    { nome: "João", cpf: "111.111.111-11", rua: "Av Andrômeda", num: "987", ddd: "99999999", tel: "99999999" },
    { nome: "Gabriel", cpf: "222.222.222-22", rua: "Av Andrômeda", num: "412", ddd: "88888888", tel: "88888888" },
    { nome: "Barbara", cpf: "333.333.333-33", rua: "Av São João", num: "789", ddd: "77777777", tel: "77777777" },
    { nome: "Márcia", cpf: "444.444.444-44", rua: "Av Andromeda", num: "452", ddd: "66666666", tel: "66666666" },
    { nome: "Lucas", cpf: "555.555.555-55", rua: "Rua das Flores", num: "123", ddd: "55555555", tel: "55555555" }
];

for (let i = 0; i < dadosClientes.length; i++) {
    const dados = dadosClientes[i];
    
    // Instancia o endereço e o cliente com os dados da iteração atual
    const endereco = new Endereco("SP", "São José dos Campos", dados.rua, dados.num);
    const cliente = new Cliente(dados.nome, dados.cpf, endereco);
    
    // Adiciona os dois telefones ao Set do cliente
    cliente.telefones.add(new Telefone(dados.ddd, dados.tel));
    cliente.telefones.add(new Telefone(dados.ddd, dados.tel));
    
    // Adiciona o cliente ao Set da empresa
    empresa.clientes.add(cliente);
}

// 3. Imprimir detalhes no console
console.log(empresa.detalhe());