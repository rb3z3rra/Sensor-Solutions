import { readSensorFile, writeSensorFile } from "../utils/sensorFile.js";

class SensorService {
  async getAllSensor() {
    const sensores = await readSensorFile();
    return sensores;
  }

  //create
  async newSensor(data) {
    //Desestrutura o body enviado como parametro (data)
    const { id, localizacao, temp } = data;

    // chama a lista de sensores
    const sensores = await this.getAllSensor();

    //Criar validações:

    // Não pode ter dados em branco
    if (!data) {
      throw new Error("Preencha as informações do sensor");
    }

    // Não pode ser repetido
    if (sensores.some((s) => s.id == id)) {
      throw new Error("O valor d ID deve ser único");
    }

    // Todos devem possuir mais de 4 caracteres
    if (id.length < 5) {
      throw new Error(`ID "${id}" deve ter pelo menos 4 caracteres`);
    }

    const sensor = { id, localizacao, temp };

    sensores.push(sensor);

    await writeSensorFile(sensores);

    return sensor;
  }

  async updateSensor(id, novosDados) {
    const sensores = await this.getAllSensor();
    const indice = sensores.findIndex((sensor) => sensor.id == id);
    if (indice === -1) {
      throw new Error(`Sensor com ${indice} não encontrado`);
    }
    sensores[indice] = {
      ...sensores[indice],
      ...novosDados,
      id: sensores[indice].id,
    };

    await writeSensorFile(sensores);
    return sensores[indice];
  }

  deleteSensor = async (id) => {
    const sensores = await this.getAllSensor();
    const indice = sensores.findIndex((sensor) => sensor.id == id);

    if (!id) {
      throw new Error("Um ID precisa ser informado");
    }

    const sensoresAtualizados = sensores.filter((sensor) => sensor.id !== id);
    await writeSensorFile(sensoresAtualizados);
    return sensores[indice];
  };
}

export const sensorService = new SensorService();
