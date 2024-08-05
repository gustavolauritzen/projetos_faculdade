/*ESCRITO POR: Gustavo Baron Lauritzen e Matheus Baron Lauritzen*/

/*CRIACAO DO SCHEMA UTILIZADO NO TRABALHO*/
CREATE SCHEMA IF NOT EXISTS trabalho1M1;
SET SEARCH_PATH = trabalho1M1;

/*QUESTAO 1*/
/*CRIACAO DAS TABELAS*/
/*tabela cidade*/
CREATE TABLE cidade (
    id_cidade SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    uf VARCHAR(2) NOT NULL
);

/*tabela mae*/
CREATE TABLE mae (
    id_mae SERIAL PRIMARY KEY,
    id_cidade INTEGER REFERENCES cidade(id_cidade),
    nome VARCHAR(100) NOT NULL,
    celular VARCHAR(15) NOT NULL
);

/*tabela medico*/
CREATE TABLE medico (
    id_medico SERIAL PRIMARY KEY,
	crm INTEGER NOT NULL,
    id_cidade INTEGER REFERENCES cidade(id_cidade),
    nome VARCHAR(100) NOT NULL,
    celular VARCHAR(15) NOT NULL,
	salario DECIMAL(10,2),
	status INTEGER
);

/*tabela nascimento*/
CREATE TABLE nascimento (
    id_nascimento SERIAL PRIMARY KEY,
	id_mae INTEGER REFERENCES mae(id_mae),
	id_medico INTEGER REFERENCES medico(id_medico),
    nome VARCHAR(100) NOT NULL,
	data_nascimento DATE NOT NULL,
	peso DECIMAL(5,3),
	altura INTEGER
);

/*tabela agendamento*/
CREATE TABLE agendamento (
    id_agendamento SERIAL PRIMARY KEY,
	id_nascimento INTEGER REFERENCES nascimento(id_nascimento),
    inicio TIMESTAMP NOT NULL,
	fim TIMESTAMP NOT NULL
);

/*FIM DA QUESTAO 1*/

/*QUESTAO 2*/
/*INSERCAO NAS TABELAS*/
/*insercao na tabela cidade*/
INSERT INTO cidade (nome, uf) VALUES
('São Paulo', 'SP'),
('Rio de Janeiro', 'RJ'),
('Belo Horizonte', 'MG');

/*insercao na tabela mae*/
INSERT INTO mae (id_cidade, nome, celular) VALUES
(1, 'Maria da Silva', '(11) 99999-9999'),
(2, 'Ana Souza', '(21) 88888-8888'),
(3, 'Carla Santos', '(31) 77777-7777');

/*insercao na tabela medico*/
INSERT INTO medico (crm, id_cidade, nome, celular, salario, status) VALUES
(12345, 1, 'Dr. João', '(11) 11111-1111', 10000.00, 1),
(54321, 2, 'Dr. Pedro', '(21) 22222-2222', 9000.00, 1),
(67890, 3, 'Dra. Ana', '(31) 33333-3333', 9500.00, 1);

/*insercao na tabela nascimento*/
INSERT INTO nascimento (id_mae, id_medico, nome, data_nascimento, peso, altura) VALUES
(1, 1, 'Joãozinho', '2024-04-01', 3.250, 50),
(2, 2, 'Pedrinho', '2024-04-02', 3.500, 52),
(3, 3, 'Aninha', '2024-04-03', 3.000, 48);

/*insercao na tabela agendamento*/
INSERT INTO agendamento (id_nascimento, inicio, fim) VALUES
(1, '2024-04-01 08:00:00', '2024-04-01 09:00:00'),
(2, '2024-04-02 10:00:00', '2024-04-02 11:00:00'),
(3, '2024-04-03 12:00:00', '2024-04-03 13:00:00');

/*FIM DA QUESTAO 2*/

/*QUESTAO 3*/
/*3.1 Crie um procedimento armazenado, utilizando a linguagem SQL, que 
receba por parâmetro o mês (inteiro) e o ano (inteiro), e retorne a quantidade de 
nascimentos no período por médico, e o nome do médico. Ordenar por quantidade
(decrescente) e por nome (alfabética).*/
/*criando a funcao*/
CREATE FUNCTION obter_quantidade_nascimentos_por_medico(
    mes_param INTEGER,
    ano_param INTEGER
)
RETURNS TABLE (
    nome_medico VARCHAR(100),
    quantidade_nascimentos INTEGER
) AS $$
    SELECT 
        m.nome AS nome_medico,
        COUNT(n.id_nascimento) AS quantidade_nascimentos
    FROM 
        medico m
    LEFT JOIN 
        nascimento n ON m.id_medico = n.id_medico
    WHERE 
        EXTRACT(MONTH FROM n.data_nascimento) = mes_param
        AND EXTRACT(YEAR FROM n.data_nascimento) = ano_param
    GROUP BY 
        m.nome
    ORDER BY 
        quantidade_nascimentos DESC,
        nome_medico;
$$ LANGUAGE sql;

/*testando a funcao*/
/*teste da quantidade de nascimentos que cada medico fez durante o mes de abril de 2024*/
SELECT * FROM obter_quantidade_nascimentos_por_medico(4, 2024);

/*fim alternativa 3.1*/

/*3.2 Crie um procedimento armazenado, utilizando a linguagem PL/pgSQL, 
que receba por parâmetro os dados do bebê, e insira um registro na tabela 
“nascimento”. Faça uma validação, antes de inserir, para lançar uma exceção
caso o ID da mãe não exista; e caso o CRM do médico informado não exista ou 
esteja inativo.*/
/*criando a funcao*/
CREATE FUNCTION inserir_nascimento(
    nome_baby VARCHAR(100),
    id_mae_param INTEGER,
    id_medico_param INTEGER,
    data_nascimento_param DATE,
    peso_param DECIMAL,
    altura_param INTEGER
)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM mae WHERE id_mae = id_mae_param) THEN
        RAISE EXCEPTION 'ID da mãe não existe';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM medico WHERE id_medico = id_medico_param AND status = 1) THEN
        RAISE EXCEPTION 'CRM do médico não existe ou está inativo';
    END IF;

    INSERT INTO nascimento (id_mae, id_medico, nome, data_nascimento, peso, altura)
    VALUES (id_mae_param, id_medico_param, nome_baby, data_nascimento_param, peso_param, altura_param);
END;
$$ LANGUAGE plpgsql;

/*testando a funcao*/
/*teste do id da mae*/
SELECT inserir_nascimento( 'Joãozinho',  8,  3, '2024-04-03', 3.2, 50);
/*teste do crm do medico*/
SELECT inserir_nascimento( 'Joãozinho',  1,  9, '2024-04-03', 3.2, 50);
/*teste do status do medico*/
SELECT inserir_nascimento( 'Joãozinho',  1,  4, '2024-04-03', 3.2, 50);

/*fim alternativa 3.2*/

/*3.3 Crie um procedimento armazenado, utilizando a linguagem PL/pgSQL, 
que receba por parâmetro o CRM do médico, o mês (inteiro) e o ano (inteiro), e 
retorne o valor do salário líquido. O salário do médico é composto pelo salário fixo 
do médico mais R$ 4.000,00 por nascimento realizado no período. Caso o 
nascimento tenha sido em uma cidade (considerar a cidade da mãe) diferente da 
cidade que o médico mora, há um custo de R$ 500,00 de descolamento por 
nascimento. Faça uma validação para lançar uma exceção caso o CRM do 
médico informado não exista ou esteja inativo.*/
/*criando a funcao*/
CREATE OR REPLACE FUNCTION calcular_salario_liquido(
	crm_medico_param INTEGER,
    mes_param INTEGER,
    ano_param INTEGER
)
RETURNS DECIMAL AS $$
DECLARE
    salario_fixo_medico DECIMAL;
    valor_adicional_nascimentos DECIMAL;
    valor_deslocamento DECIMAL := 0;
    salario_liquido DECIMAL;
BEGIN

    SELECT salario INTO salario_fixo_medico
    FROM medico
    WHERE crm = crm_medico_param AND status = 1;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'CRM do médico não existe ou está inativo';
    END IF;

    SELECT COUNT(*) * 4000 INTO valor_adicional_nascimentos
    FROM nascimento
	INNER JOIN medico ON nascimento.id_medico = medico.id_medico
    WHERE EXTRACT(MONTH FROM data_nascimento) = mes_param
    AND EXTRACT(YEAR FROM data_nascimento) = ano_param
    AND medico.crm = crm_medico_param;

    SELECT COUNT(*) * 500 INTO valor_deslocamento
    FROM nascimento n
    JOIN mae m ON n.id_mae = m.id_mae
    JOIN medico med ON n.id_medico = med.id_medico
    WHERE EXTRACT(MONTH FROM n.data_nascimento) = mes_param
    AND EXTRACT(YEAR FROM n.data_nascimento) = ano_param
    AND med.crm = crm_medico_param
    AND m.id_cidade <> med.id_cidade;

    salario_liquido := salario_fixo_medico + valor_adicional_nascimentos - valor_deslocamento;

    RETURN salario_liquido;
END;
$$ LANGUAGE plpgsql;

/*testando a funcao*/
/*testando o valor adicional com nascimento e sem deslocamento*/
INSERT INTO nascimento (id_mae, id_medico, nome, data_nascimento, peso, altura) VALUES
(2, 2, 'Heitor', '2024-04-03', 3.050, 55);
SELECT calcular_salario_liquido(54321, 4, 2024) AS salario_liquido_medico;
/*testando o valor adicional com nascimento e com deslocamento*/
INSERT INTO nascimento (id_mae, id_medico, nome, data_nascimento, peso, altura) VALUES
(2, 1, 'Enzo', '2024-04-02', 3.500, 52);
SELECT calcular_salario_liquido(12345, 4, 2024) AS salario_liquido_medico;

/*fim alternativa 3.3*/
/*FIM QUESTAO 3*/

/*QUESTAO 4*/
/*4.1 crie uma função de gatilho que, ao inserir um registro na tabela 
“nascimento”, valide se o médico está ativo. Caso estiver inativo lançar uma 
mensagem de exceção: “médico inativo”.*/
/*criando a funcao*/
CREATE OR REPLACE FUNCTION valida_medico_ativo()
RETURNS TRIGGER AS $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM medico WHERE id_medico = NEW.id_medico AND status = 1
    ) THEN
        RAISE EXCEPTION 'médico inativo';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

/*criando o trigger*/
CREATE TRIGGER valida_medico_ativo_trigger
BEFORE INSERT ON nascimento
FOR EACH ROW
EXECUTE FUNCTION valida_medico_ativo();

/*testando o trigger*/
/*insere medico inativo*/
INSERT INTO medico (crm, id_cidade, nome, celular, salario, status) VALUES
(44444, 2, 'Dr. jose', '(11) 11211-1121', 15000.00, 0);
/*teste de insercao de medico inativo*/
INSERT INTO nascimento (id_mae, id_medico, nome, data_nascimento, peso, altura) VALUES
(1, 4, 'Josefino', '2000-04-01', 3.700, 60);

/*fim alternativa 4.1*/

/*4.2 crie uma função de gatilho para não permitir valor nulo nas colunas nome, 
data_nascimento, peso e altura da tabela “nascimento”, ao atualizar um registro. 
Deve-se lançar uma exceção customizada para cada coluna.*/
/*criando a funcao*/
CREATE OR REPLACE FUNCTION valida_nascimento_not_null()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.nome IS NULL THEN
        RAISE EXCEPTION 'O campo nome não pode ser nulo';
    END IF;

    IF NEW.data_nascimento IS NULL THEN
        RAISE EXCEPTION 'O campo data_nascimento não pode ser nulo';
    END IF;

    IF NEW.peso IS NULL THEN
        RAISE EXCEPTION 'O campo peso não pode ser nulo';
    END IF;

    IF NEW.altura IS NULL THEN
        RAISE EXCEPTION 'O campo altura não pode ser nulo';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

/*criando o trigger*/
CREATE TRIGGER valida_nascimento_not_null_trigger
BEFORE UPDATE ON nascimento
FOR EACH ROW
EXECUTE FUNCTION valida_nascimento_not_null();

/*testando o trigger*/
/*teste campo nome*/
UPDATE nascimento SET nome = NULL WHERE id_nascimento = 1;
/*teste campo data_nascimento*/
UPDATE nascimento SET data_nascimento = NULL WHERE id_nascimento = 1;
/*teste campo peso*/
UPDATE nascimento SET peso = NULL WHERE id_nascimento = 1;
/*teste campo altura*/
UPDATE nascimento SET altura = NULL WHERE id_nascimento = 1;

/*fim alternativa 4.2*/

/*4.3 crie uma função de gatilho para não permitir agendamentos fora do 
expediente do hospital. Lance uma mensagem de exceção. Leve em 
consideração as seguintes regras de negócio:
a. Expediente: 08:00 até 12:00; 13:30 até 17:30;
b. Não há expediente no sábado e no domingo;
c. Não é permitido que um agendamento ultrapasse 
   o horário do expediente 
(exemplo: o agendamento que inicia às 11:50 e finaliza às 12:10 não 
é válido).*/
/*criando a funcao*/
CREATE OR REPLACE FUNCTION valida_horario_expediente()
RETURNS TRIGGER AS $$
BEGIN
    IF EXTRACT(DOW FROM NEW.inicio) IN (0, 6) THEN
        RAISE EXCEPTION 'Não há expediente aos sábados e domingos';
    END IF;

    IF EXTRACT(HOUR FROM NEW.inicio) < 8 OR 
       (EXTRACT(HOUR FROM NEW.inicio) >= 12 AND EXTRACT(MINUTE FROM NEW.inicio) > 0) OR
       (EXTRACT(HOUR FROM NEW.inicio) >= 13 AND EXTRACT(MINUTE FROM NEW.inicio) < 30) OR
       EXTRACT(HOUR FROM NEW.inicio) >= 18 THEN
        RAISE EXCEPTION 'Agendamento fora do horário de expediente';
    END IF;

    IF EXTRACT(HOUR FROM NEW.fim) >= 12 OR 
       (EXTRACT(HOUR FROM NEW.fim) >= 17 AND EXTRACT(MINUTE FROM NEW.fim) > 30) OR
       EXTRACT(HOUR FROM NEW.fim) < EXTRACT(HOUR FROM NEW.inicio) OR
       (EXTRACT(HOUR FROM NEW.fim) = EXTRACT(HOUR FROM NEW.inicio) AND EXTRACT(MINUTE FROM NEW.fim) <= EXTRACT(MINUTE FROM NEW.inicio)) THEN
        RAISE EXCEPTION 'Agendamento ultrapassa o horário de expediente';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

/*criando o trigger*/
CREATE TRIGGER valida_horario_expediente_trigger
BEFORE INSERT OR UPDATE ON agendamento
FOR EACH ROW
EXECUTE FUNCTION valida_horario_expediente();

/*testando o trigger*/
/*teste de agendamento aos sabados*/
INSERT INTO agendamento (id_nascimento, inicio, fim) 
VALUES (1, '2024-04-06 07:00:00', '2024-04-06 08:00:00');
/*teste de agendamento aos domingos*/
INSERT INTO agendamento (id_nascimento, inicio, fim) 
VALUES (1, '2024-04-07 07:00:00', '2024-04-06 08:00:00');
/*teste de agendamento fora do horario de atendimento*/
INSERT INTO agendamento (id_nascimento, inicio, fim) 
VALUES (1, '2024-04-05 07:00:00', '2024-04-06 08:00:00');
/*teste de agendamento que ultrapassa o horario de atendimento*/
INSERT INTO agendamento (id_nascimento, inicio, fim) 
VALUES (1, '2024-04-04 11:50:00', '2024-04-06 12:10:00');

/*fim alternativa 4.3*/
/*FIM QUESTAO 4*/