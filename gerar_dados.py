import random
from datetime import datetime
from banco import conectar

def gerar_registro():
    temperatura = round(random.uniform(20, 30), 1)
    umidade = round(random.uniform(40, 80), 1)
    horario = datetime.now().strftime("%d/%m/%Y %H:%M:%S")

    conexao = conectar()
    cursor = conexao.cursor()

    cursor.execute('''
        INSERT INTO registros (temperatura, umidade, horario)
        VALUES (?, ?, ?)
    ''', (temperatura, umidade, horario))

    conexao.commit()
    conexao.close()

    print("Registro salvo com sucesso!")
    print("Temperatura:", temperatura, "°C")
    print("Umidade:", umidade, "%")
    print("Horário:", horario)


if __name__ == "__main__":
    gerar_registro()
