from flask import Flask, render_template, request, redirect, url_for
from banco import conectar, criar_tabelas
import random
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def inicio():
    temperatura = round(random.uniform(20, 30), 1)
    umidade = round(random.uniform(40, 80), 1)

    if umidade < 30:
        status = "Solo seco - necessita de irrigação"
    elif umidade <= 60:
        status = "Umidade adequada"
    else:
        status = "Solo muito úmido"

    horario = datetime.now().strftime("%d/%m/%Y %H:%M:%S")

    conexao = conectar()
    cursor = conexao.cursor()

    cursor.execute('''
        INSERT INTO registros (temperatura, umidade, horario)
        VALUES (?, ?, ?)
    ''', (temperatura, umidade, horario))

    conexao.commit()

    cursor.execute('SELECT * FROM usuarios WHERE id = 1')
    usuario = cursor.fetchone()

    conexao.close()

    return render_template(
        'index.html',
        temperatura=temperatura,
        umidade=umidade,
        horario=horario,
        status=status,
        usuario=usuario
    )


@app.route('/perfil', methods=['GET', 'POST'])
def perfil():
    conexao = conectar()
    cursor = conexao.cursor()

    if request.method == 'POST':
        nome = request.form['nome']
        idade = request.form['idade']
        endereco = request.form['endereco']

        cursor.execute('SELECT id FROM usuarios WHERE id = 1')
        usuario = cursor.fetchone()

        if usuario:
            cursor.execute('''
                UPDATE usuarios
                SET nome = ?, idade = ?, endereco = ?
                WHERE id = 1
            ''', (nome, idade, endereco))
        else:
            cursor.execute('''
                INSERT INTO usuarios (id, nome, idade, endereco)
                VALUES (1, ?, ?, ?)
            ''', (nome, idade, endereco))

        conexao.commit()
        conexao.close()

        return redirect(url_for('inicio'))

    cursor.execute('SELECT * FROM usuarios WHERE id = 1')
    usuario = cursor.fetchone()

    conexao.close()

    return render_template('perfil.html', usuario=usuario)

@app.route('/registros')
def registros():
    conexao = conectar()
    cursor = conexao.cursor()

    cursor.execute('SELECT * FROM registros ORDER BY id DESC')
    dados = cursor.fetchall()

    conexao.close()

    return render_template('registros.html', registros=dados)
@app.route('/dashboard')
def dashboard():
    conexao = conectar()
    cursor = conexao.cursor()

    cursor.execute('''
        SELECT temperatura, umidade, horario
        FROM registros
        ORDER BY id DESC
        LIMIT 10
    ''')

    dados = cursor.fetchall()
    conexao.close()

    # Organizar as medições em ordem cronológica
    dados = list(reversed(dados))

    horarios = [registro['horario'] for registro in dados]
    temperaturas = [registro['temperatura'] for registro in dados]
    umidades = [registro['umidade'] for registro in dados]

    return render_template(
        'dashboard.html',
        horarios=horarios,
        temperaturas=temperaturas,
        umidades=umidades
    )




if __name__ == '__main__':
    criar_tabelas()
    app.run(debug=True)





