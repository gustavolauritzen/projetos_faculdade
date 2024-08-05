// ESCRITO POR: Gustavo Baron Lauritzen e Matheus Baron Lauritzen

// Select the database to use.
use('aula_19_06');

//PARTE 2: Construcao das colecoes com as implementacoes dos relacionamentos necessarios entre elas
// Coleção Produtos
db.createCollection("produtos", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nome", "descricao", "preco", "categoria", "data_adicionado"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                nome: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                descricao: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                preco: {
                    bsonType: "decimal",
                    description: "must be a decimal and is required"
                },
                categoria: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                data_adicionado: {
                    bsonType: "date",
                    description: "must be a date and is required"
                },
                autor: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Livro'"
                },
                isbn: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Livro'"
                },
                editora: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Livro'"
                },
                marca: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Eletrodoméstico'"
                },
                modelo: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Eletrodoméstico'"
                },
                voltagem: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Eletrodoméstico'"
                }
            }
        }
    }
});

// Coleção Clientes
db.createCollection("clientes", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nome", "email", "senha", "enderecos"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                nome: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                email: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                senha: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                enderecos: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["endereco", "principal"],
                        properties: {
                            endereco: {
                                bsonType: "string",
                                description: "must be a string and is required"
                            },
                            principal: {
                                bsonType: "bool",
                                description: "must be a boolean and is required"
                            }
                        }
                    },
                    description: "must be an array of addresses and is required"
                },
                cartoes_credito: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["numero_cartao", "nome_titular", "validade", "cvv"],
                        properties: {
                            numero_cartao: {
                                bsonType: "string",
                                description: "must be a string and is required"
                            },
                            nome_titular: {
                                bsonType: "string",
                                description: "must be a string and is required"
                            },
                            validade: {
                                bsonType: "string",
                                description: "must be a string and is required"
                            },
                            cvv: {
                                bsonType: "int",
                                description: "must be an integer and is required"
                            }
                        }
                    },
                    description: "must be an array of credit cards"
                }
            }
        }
    }
});

// Coleção Vendas
db.createCollection("vendas", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["cliente_id", "produtos", "endereco_entrega", "valor_total", "data_venda"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                cliente_id: {
                    bsonType: "objectId",
                    description: "must be an objectId referencing a cliente and is required"
                },
                produtos: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["produto_id", "quantidade"],
                        properties: {
                            produto_id: {
                                bsonType: "objectId",
                                description: "must be an objectId referencing a produto and is required"
                            },
                            quantidade: {
                                bsonType: "int",
                                description: "must be an integer and is required"
                            }
                        }
                    },
                    description: "must be an array of products and is required"
                },
                endereco_entrega: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                valor_total: {
                    bsonType: "decimal",
                    description: "must be a decimal and is required"
                },
                data_venda: {
                    bsonType: "date",
                    description: "must be a date and is required"
                }
            }
        }
    }
});

// Coleção Avaliacoes
db.createCollection("avaliacoes", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["produto_id", "cliente_id", "nota", "comentario", "data_avaliacao"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                produto_id: {
                    bsonType: "objectId",
                    description: "must be an objectId referencing a produto and is required"
                },
                cliente_id: {
                    bsonType: "objectId",
                    description: "must be an objectId referencing a cliente and is required"
                },
                nota: {
                    bsonType: "int",
                    minimum: 1,
                    maximum: 5,
                    description: "must be an integer between 1 and 5 and is required"
                },
                comentario: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                data_avaliacao: {
                    bsonType: "date",
                    description: "must be a date and is required"
                }
            }
        }
    }
});

//PARTE 3: Construcao das colecoes com as implementacoes dos relacionamentos necessarios entre elas e 
//         possui as alteracoes que impoem um esquema para os campos em comum aos produtos, necessários 
//         para a venda e avaliação de produtos.
// Select the database to use.
use('aula_19_06');
// Coleção Produtos com Esquema Base
db.createCollection("produtos", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nome", "descricao", "preco", "categoria", "data_adicionado"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                nome: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                descricao: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                preco: {
                    bsonType: "decimal",
                    description: "must be a decimal and is required"
                },
                categoria: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                data_adicionado: {
                    bsonType: "date",
                    description: "must be a date and is required"
                },
                // Campos específicos para Livros
                autor: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Livro'"
                },
                isbn: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Livro'"
                },
                editora: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Livro'"
                },
                // Campos específicos para Eletrodomésticos
                marca: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Eletrodoméstico'"
                },
                modelo: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Eletrodoméstico'"
                },
                voltagem: {
                    bsonType: "string",
                    description: "must be a string if the category is 'Eletrodoméstico'"
                }
            }
        }
    }
});
// Coleção Vendas com referência aos campos comuns dos Produtos
db.createCollection("vendas", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["cliente_id", "produtos", "endereco_entrega", "valor_total", "data_venda"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                cliente_id: {
                    bsonType: "objectId",
                    description: "must be an objectId referencing a cliente and is required"
                },
                produtos: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["produto_id", "nome", "descricao", "preco", "quantidade"],
                        properties: {
                            produto_id: {
                                bsonType: "objectId",
                                description: "must be an objectId referencing a produto and is required"
                            },
                            nome: {
                                bsonType: "string",
                                description: "must be a string and is required"
                            },
                            descricao: {
                                bsonType: "string",
                                description: "must be a string and is required"
                            },
                            preco: {
                                bsonType: "decimal",
                                description: "must be a decimal and is required"
                            },
                            quantidade: {
                                bsonType: "int",
                                description: "must be an integer and is required"
                            }
                        }
                    },
                    description: "must be an array of products and is required"
                },
                endereco_entrega: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                valor_total: {
                    bsonType: "decimal",
                    description: "must be a decimal and is required"
                },
                data_venda: {
                    bsonType: "date",
                    description: "must be a date and is required"
                }
            }
        }
    }
});
// Coleção Avaliacoes com referência aos campos comuns dos Produtos
db.createCollection("avaliacoes", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["produto_id", "cliente_id", "nota", "comentario", "data_avaliacao"],
            properties: {
                _id: {
                    bsonType: "objectId"
                },
                produto_id: {
                    bsonType: "objectId",
                    description: "must be an objectId referencing a produto and is required"
                },
                cliente_id: {
                    bsonType: "objectId",
                    description: "must be an objectId referencing a cliente and is required"
                },
                nome_produto: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                descricao_produto: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                preco_produto: {
                    bsonType: "decimal",
                    description: "must be a decimal and is required"
                },
                nota: {
                    bsonType: "int",
                    minimum: 1,
                    maximum: 5,
                    description: "must be an integer between 1 and 5 and is required"
                },
                comentario: {
                    bsonType: "string",
                    description: "must be a string and is required"
                },
                data_avaliacao: {
                    bsonType: "date",
                    description: "must be a date and is required"
                }
            }
        }
    }
});

//PARTE 4: Populando as tabelas de forma a possibilitar a verificação e aplicação das 
//         consultas solicitadas na parte 5

// Select the database to use.
use('aula_19_06');

// Importando ObjectId (necessário se você estiver executando em um ambiente Node.js, caso contrário, no shell do MongoDB, ObjectId já está disponível)
const { ObjectId } = require('mongodb');

// Gerar novos ObjectId para os documentos
const produtoIdLivro1 = new ObjectId();
const produtoIdLivro2 = new ObjectId();
const produtoIdEletrodomestico1 = new ObjectId();
const produtoIdEletrodomestico2 = new ObjectId();
const clienteIdJoao = new ObjectId();
const clienteIdMaria = new ObjectId();
const vendaId1 = new ObjectId();
const avaliacaoId1 = new ObjectId();
const avaliacaoId2 = new ObjectId();

// Inserindo produtos
db.produtos.insertMany([
    {
        _id: produtoIdLivro1,
        nome: "O Senhor dos Anéis",
        descricao: "Uma obra de fantasia épica",
        preco: NumberDecimal("120.00"),
        categoria: "Livro",
        data_adicionado: new Date(),
        autor: "J.R.R. Tolkien",
        isbn: "978-3-16-148410-0",
        editora: "HarperCollins"
    },
    {
        _id: produtoIdLivro2,
        nome: "Cozinha Inteligente",
        descricao: "Um livro de receitas para chefs modernos",
        preco: NumberDecimal("80.00"),
        categoria: "Livro",
        data_adicionado: new Date(),
        autor: "Jamie Oliver",
        isbn: "978-1-23-456789-0",
        editora: "Penguin Books"
    },
    {
        _id: produtoIdEletrodomestico1,
        nome: "Liquidificador Turbo",
        descricao: "Eletrodoméstico de alta performance",
        preco: NumberDecimal("250.00"),
        categoria: "Eletrodoméstico",
        data_adicionado: new Date(),
        marca: "Electrolux",
        modelo: "LT500",
        voltagem: "110V"
    },
    {
        _id: produtoIdEletrodomestico2,
        nome: "Micro-ondas MasterChef",
        descricao: "Micro-ondas com múltiplas funções",
        preco: NumberDecimal("150.00"),
        categoria: "Eletrodoméstico",
        data_adicionado: new Date(),
        marca: "Samsung",
        modelo: "MC32K7055CK",
        voltagem: "220V"
    }
]);

// Inserindo clientes
db.clientes.insertMany([
    {
        _id: clienteIdJoao,
        nome: "João Silva",
        email: "joao.silva@example.com",
        senha: "senha123",
        enderecos: [
            { endereco: "Rua das Flores, 123, São Paulo, SP", principal: true },
            { endereco: "Avenida Paulista, 456, São Paulo, SP", principal: false }
        ],
        cartoes_credito: [
            { numero_cartao: "1111-2222-3333-4444", nome_titular: "João Silva", validade: "12/25", cvv: 123 }
        ]
    },
    {
        _id: clienteIdMaria,
        nome: "Maria Oliveira",
        email: "maria.oliveira@example.com",
        senha: "senha456",
        enderecos: [
            { endereco: "Rua das Acácias, 789, Rio de Janeiro, RJ", principal: true }
        ],
        cartoes_credito: [
            { numero_cartao: "5555-6666-7777-8888", nome_titular: "Maria Oliveira", validade: "10/24", cvv: 456 }
        ]
    }
]);

// Inserindo vendas
db.vendas.insertMany([
    {
        _id: vendaId1,
        cliente_id: clienteIdJoao,
        produtos: [
            { produto_id: produtoIdLivro1, nome: "O Senhor dos Anéis", descricao: "Uma obra de fantasia épica", preco: NumberDecimal("120.00"), quantidade: 1 },
            { produto_id: produtoIdEletrodomestico2, nome: "Micro-ondas MasterChef", descricao: "Micro-ondas com múltiplas funções", preco: NumberDecimal("150.00"), quantidade: 1 }
        ],
        endereco_entrega: "Rua das Flores, 123, São Paulo, SP",
        valor_total: NumberDecimal("270.00"),
        data_venda: new Date()
    }
]);

// Inserindo avaliações
db.avaliacoes.insertMany([
    {
        _id: avaliacaoId1,
        produto_id: produtoIdLivro1,
        cliente_id: clienteIdJoao,
        nome_produto: "O Senhor dos Anéis",
        descricao_produto: "Uma obra de fantasia épica",
        preco_produto: NumberDecimal("120.00"),
        nota: 5,
        comentario: "Excelente livro!",
        data_avaliacao: new Date()
    },
    {
        _id: avaliacaoId2,
        produto_id: produtoIdEletrodomestico2,
        cliente_id: clienteIdMaria,
        nome_produto: "Micro-ondas MasterChef",
        descricao_produto: "Micro-ondas com múltiplas funções",
        preco_produto: NumberDecimal("150.00"),
        nota: 4,
        comentario: "Muito bom, mas poderia ser mais barato.",
        data_avaliacao: new Date()
    }
]);

//PARTE 5:  Criando as seguintes consultas:
//          a. Apresentar produtos de um tipo específico (livro ou eletrodoméstico) que esteja 
//             entre uma faixa de valores (por exemplo, entre 50 a 200 reais). 
//          b. Apresentar todas as avaliações de um determinado produto.
//          c. Apresentar todas as avaliações de produtos de um determinado cliente.
//          d. Apresentar todas os produtos e os dados do cliente de uma determinada venda.
//          e. Apresentar para uma avaliação específica, com os seguintes campos: da avaliação 
//             mostrar título, nota, descrição e data da avaliação; do cliente o seu nome, email e 
//             endereço; e do produto, seu nome, valor e descrição

// Consulta a. Apresentar produtos de um tipo específico (livro ou eletrodoméstico) que esteja 
//             entre uma faixa de valores (por exemplo, entre 50 a 200 reais):
// Select the database to use.
use('aula_19_06');
db.produtos.find({
    categoria: "Livro",
    preco: { $gte: NumberDecimal("50.00"), $lte: NumberDecimal("200.00") }
});

// Consulta b. Apresentar todas as avaliações de um determinado produto:
// Select the database to use.
use('aula_19_06');
const produtoId = ObjectId("66737bf46749842dda242d4b");
db.avaliacoes.find({ produto_id: produtoId });

// Consulta c. Apresentar todas as avaliações de produtos de um determinado cliente:
// Select the database to use.
use('aula_19_06');
const clienteId = ObjectId("66737bf46749842dda242d50");
db.avaliacoes.find({ cliente_id: clienteId });

// Consulta d. Apresentar todas os produtos e os dados do cliente de uma determinada venda:
// Select the database to use.
use('aula_19_06');
const vendaId = ObjectId("66737bf46749842dda242d51");  
db.vendas.aggregate([
    { $match: { _id: vendaId } },
    { $lookup: {
        from: "clientes",
        localField: "cliente_id",
        foreignField: "_id",
        as: "cliente"
    }},
    { $unwind: "$cliente" },
    { $project: {
        _id: 0,
        produtos: 1,
        "cliente.nome": 1,
        "cliente.email": 1,
        "cliente.enderecos": 1
    }}
]);

//Consulta e. Apresentar para uma avaliação específica, com os seguintes campos: da avaliação 
//             mostrar título, nota, descrição e data da avaliação; do cliente o seu nome, email e 
//             endereço; e do produto, seu nome, valor e descrição:
// Select the database to use.
use('aula_19_06');
const avaliacaoId = ObjectId("66737bf46749842dda242d52"); 
db.avaliacoes.aggregate([
    { $match: { _id: avaliacaoId } },
    { $lookup: {
        from: "clientes",
        localField: "cliente_id",
        foreignField: "_id",
        as: "cliente"
    }},
    { $lookup: {
        from: "produtos",
        localField: "produto_id",
        foreignField: "_id",
        as: "produto"
    }},
    { $unwind: "$cliente" },
    { $unwind: "$produto" },
    { $project: {
        _id: 0,
        "avaliacao.titulo": "$comentario",
        "avaliacao.nota": "$nota",
        "avaliacao.descricao": "$comentario",
        "avaliacao.data": "$data_avaliacao",
        "cliente.nome": "$cliente.nome",
        "cliente.email": "$cliente.email",
        "cliente.endereco": { $arrayElemAt: ["$cliente.enderecos.endereco", 0] },  // Selecionando o primeiro endereço
        "produto.nome": "$produto.nome",
        "produto.valor": "$produto.preco",
        "produto.descricao": "$produto.descricao"
    }}
]);