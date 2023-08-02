
// Desenvolvido por Gustavo Baron Lauritzen

#include <iostream>

using namespace std;

class Conta{
	float saldo = 0, divida = 0;

public:

	bool sacar(Conta &con, float val) {
		if (val <= con.saldo) {
			con.saldo = con.saldo - val;
			return true;
		}
		else {
			return false;
		}
	}
	
	bool depositar(Conta &con, float val) {
		if (val > 0) {
			con.saldo = con.saldo + val;
			return true;
		}
		else {
			return false;
		}
	}

	bool transferir(Conta &con1, Conta &con2,float val) {
		if (val <= con1.saldo) {
			con1.saldo = con1.saldo - val;
			con2.saldo = con2.saldo + val;
			return true;
		}
		else {
			return false;
		}
	}
	
	bool emprestar(Conta &con, float val) {
		if (val <= 1000) {
			if (con.divida <= 1000) {
				con.divida = con.divida + val;
				con.saldo = con.saldo + con.divida;
				return true;
			}
			else {
				return false;
			}
		}
		else {
			return false;
		}
	}
	bool pagar_divida(Conta &con, float val) {
		if (val > 0) {
			if (con.divida > 0) {
				if (val > con.divida) {
					return false;
				}
				else {
					con.divida = con.divida - val;
					return true;
				}
			}
		}
	}

	float exibir_saldo(Conta con) {
		return con.saldo - con.divida;
	}
};

int main()
{
	int entrada = 0;
	Conta con_cliente;
	Conta con_transferida;
	float val = 0;

	do{
		system("cls");
		cout << "O que voce quer fazer?\n";
		cout << "1 - Sacar\n";
		cout << "2 - Depositar\n";
		cout << "3 - Transferir\n";
		cout << "4 - Realizar algum emprestimo\n";
		cout << "5 - Pagar alguma divida\n";
		cout << "6 - Visualizar o seu Saldo\n";
		cout << "7 - Sair\n";
		cin >> entrada;

		switch (entrada) {
		case 1:
			system("cls");
			cout << "Valor: \n";
			cin >> val;
			cout << con_cliente.sacar(con_cliente, val);
			break;
		case 2:
			system("cls");
			cout << "Valor: \n";
			cin >> val;
			cout << con_cliente.depositar(con_cliente, val);
			break;
		case 3:
			system("cls");
			cout << "Valor: \n";
			cin >> val;
			cout << con_cliente.transferir(con_cliente, con_transferida, val);
			break;
		case 4:
			system("cls");
			cout << "Valor: \n";
			cin >> val;
			cout << con_cliente.emprestar(con_cliente, val);
			break;
		case 5:
			system("cls");
			cout << "Valor: \n";
			cin >> val;
			cout << con_cliente.pagar_divida(con_cliente, val);
			break;
		case 6:
				system("cls");
				cout << con_cliente.exibir_saldo(con_cliente);
			break;
		default:
			cout << "Valor invalido\n";
			break;
		}
	} while (entrada != 7);
}