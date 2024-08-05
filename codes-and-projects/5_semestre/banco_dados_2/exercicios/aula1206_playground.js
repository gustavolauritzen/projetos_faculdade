// ESCRITO POR: Gustavo Baron Lauritzen e Matheus Baron Lauritzen

// Select the database to use.
use('aula_12_06');

//PARTE 1: Construcao das colecoes
// Coleção Produtos
db.createCollection("produtos", {
  validator: {
      $jsonSchema: {
          bsonType: "object",
          required: ["produto_id", "nome", "descricao", "preco", "categoria", "data_adicionado"],
          properties: {
              produto_id: {
                  bsonType: "objectId",
                  description: "must be a unique identifier and is required"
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
          required: ["cliente_id", "nome", "email", "senha", "enderecos"],
          properties: {
              cliente_id: {
                  bsonType: "objectId",
                  description: "must be a unique identifier and is required"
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
          required: ["venda_id", "cliente_id", "produtos", "endereco_entrega", "valor_total", "data_venda"],
          properties: {
              venda_id: {
                  bsonType: "objectId",
                  description: "must be a unique identifier and is required"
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
          required: ["avaliacao_id", "produto_id", "cliente_id", "nota", "comentario", "data_avaliacao"],
          properties: {
              avaliacao_id: {
                  bsonType: "objectId",
                  description: "must be a unique identifier and is required"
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
