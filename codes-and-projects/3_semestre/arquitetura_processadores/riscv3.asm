.data

	texto1: .asciz "Valor S0: "
	texto2: .asciz "Valor S1: "

.text

	#Imprime a string colocando em a0
	addi a7, zero, 4
	la a0, texto1
	ecall
	
	#solicita um inteiro
	addi a7, zero, 5
	ecall
	add s0, zero, a0 #salva em s0 o valor digitado
	
	#Imprime a string colocando em a0
	addi a7, zero, 4
	la a0, texto2
	ecall
	
	#solicita um inteiro
	addi a7, zero, 5
	ecall
	add s1, zero, a0 #salva em s1 o valor digitado
	
	#fazendo o swap
	add t0, zero, s1
	add s1, zero, s0
	add s0, zero, t0
	
	#Imprime a string colocando em a0
	addi a7, zero, 4
	la a0, texto1
	ecall
	
	#imprime o inteiro
	addi a7, zero, 1
	add a0, zero, s0
	ecall
	
	#Imprime a string colocando em a0
	addi a7, zero, 4
	la a0, texto2
	ecall
	
	#imprime o inteiro
	addi a7, zero, 1
	add a0, zero, s1
	ecall