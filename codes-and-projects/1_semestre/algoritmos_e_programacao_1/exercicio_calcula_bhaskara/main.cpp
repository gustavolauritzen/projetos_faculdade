#include <iostream>
#include <fstream>
#include <math.h>

using namespace std;

void LerCoeficientes(float &a, float &b,  float&c){
    cout << "Coeficiente a: ";
    cin >> a;
    cout << "Coeficiente b: ";
    cin >> b;
    cout << "Coeficiente c: ";
    cin >> c;
}

void CalculaBhaskara(float a, float b , float c){
 float root1, root2, delta;
 ofstream calcula;
 calcula.open("bhaskara.txt");
 if(a != 0){
        delta = (b*b) - (4*a*c);
        if(delta<0){
            if(calcula.is_open()){
                calcula << "Não tem raízes reais\n";
            }else{
                cout<< "O arquivo não pode ser aberto";
            }
        }
        else if (delta==0){
            root1=(-b)/(2*a);
            if(calcula.is_open()){
                calcula << "Possui apenas uma raiz real: " << root1;
            }else{
                cout<< "O arquivo não pode ser aberto";
            }
        }else{
            root1=(-b - sqrt(delta))/(2*a);
            root2=(-b + sqrt(delta))/(2*a);
            if(calcula.is_open()){
                calcula << "Raiz 1: " << root1 << "\n";
                calcula << "Raiz 2: " << root2 << "\n";
            }else{
                cout<< "O arquivo não pode ser aberto";
            }
        }
    }else{
        cout <<"a=0, não é uma equação do segundo grau\n";
    }
    calcula.close();
}

int main()
{
    float a, b, c;

    LerCoeficientes(a, b, c);
    CalculaBhaskara(a, b, c);
    return 0;
}
