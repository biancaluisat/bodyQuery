import express from "express";
import dotenv from "dotenv";
import dados from "./src/data/dados.js";
const { bruxos, varinhas, pocoes, animais } = dados

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});

app.get('/bruxos', (req, res) => {
    const { casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;
  
    if (casa) {
      resultado = resultado.filter(b => b.casa.toLowerCase() === casa.toLowerCase());
    }
  
    if (ano) {
      resultado = resultado.filter(b => b.ano == ano);
    }
  
    if (especialidade) {
      resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});

app.get('/stats', (req, res) => {
  const { casa } = req.query;
  let resultado = bruxos;

  if (casa) {
    resultado = resultado.filter(b => b.casa.toLowerCase() === casa.toLowerCase());
  }

  res.status(200).json({
    Total: `em ${casa}, há ${resultado.length} bruxos`,
  });
});

app.get('/varinhas', (req, res) => {
  const { material, nucleo, comprimento } = req.query;
  let resultado = varinhas;

  if (material) {
    resultado = resultado.filter(v => v.material.toLowerCase() === material.toLowerCase());
  }

  if (nucleo) {
    resultado = resultado.filter(v => v.nucleo.toLowerCase().includes(nucleo.toLowerCase()));
  }

  if (comprimento) {
    resultado = resultado.filter(v => v.comprimento == comprimento);
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

app.get('/pocoes', (req, res) => {
  const { nome, efeito} = req.query;
  let resultado = pocoes;

  if (nome) {
    resultado = resultado.filter(p => p.nome.toLowerCase() === nome.toLowerCase());
  }

  if (efeito) {
    resultado = resultado.filter(p => p.efeito.toLowerCase().includes(efeito.toLowerCase()));
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

app.get('/animais', (req, res) => {
  const { tipo, nome} = req.query;
  let resultado = animais;

  if (nome) {
    resultado = resultado.filter(a => a.nome.toLowerCase() === nome.toLowerCase());
  }

  if (tipo) {
    resultado = resultado.filter(a => a.tipo.toLowerCase().includes(tipo.toLowerCase()));
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

app.use(express.json());

app.post('/bruxos', (req, res) => {
    const { nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } = req.body;
    
    console.log('Dados recebidos:', req.body);
    
    if (!nome || !casa || !ano || !vivo) {
        return res.status(400).json({
            success: false,
            message: "Nome, casa, ano e estar vivo são obrigatórios para um bruxo!"
        });
    }

    const novoBruxo = {
        id: bruxos.length + 1,
        nome,
        casa: casa,
        ano: parseInt(ano),
        varinha: varinha || "Ainda não definido",
        mascote: mascote || "Ainda não definido",
        patrono: patrono || "Ainda não descoberto",
        especialidade: especialidade || "Em desenvolvimento",
        vivo: vivo
    };

    bruxos.push(novoBruxo);
    
    res.status(201).json({
        success: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo
    });
});

app.post('/varinhas', (req, res) => {
  const {  material, nucleo, comprimento } = req.body;
  
  console.log('Dados recebidos:', req.body);
  
  if (!material || !nucleo || !comprimento) {
      return res.status(400).json({
          success: false,
          message: "Material, comprimento e núcleo são obrigatórios para uma varinha!"
      });
  }

  const novaVarinha = {
      id: varinhas.length + 1,
      material: material,
      nucleo: nucleo,
      comprimento: comprimento
  };

  varinhas.push(novaVarinha);
  
  res.status(201).json({
      success: true,
      message: "Novo bruxo adicionado a Hogwarts!",
      data: novaVarinha
  });
});

app.listen(serverPort, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});

