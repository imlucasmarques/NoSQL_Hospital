const neo4j = require('neo4j-driver');

const driver = neo4j.driver('neo4j://localhost', neo4j.auth.basic('neo4j', 'password'));

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const waitForNeo4j = async (retries = 10, delay = 5000) => {
  for (let i = 0; i < retries; i++) {
    try {
      console.log(`Attempting to connect to Neo4j (attempt ${i + 1}/${retries})...`);
      const session = driver.session();
      await session.run('RETURN 1');
      await session.close();
      console.log('Successfully connected to Neo4j!');
      return true;
    } catch (error) {
      console.warn(`Failed to connect to Neo4j: ${error.message}. Retrying in ${delay / 1000} seconds...`);
      await sleep(delay);
    }
  }
  console.error('Failed to connect to Neo4j after multiple retries.');
  return false;
};

const createData = async () => {
  const session = driver.session();
  try {
    // Clear existing data before creating new data
    await session.run('MATCH (n) DETACH DELETE n');
    console.log('Existing data cleared.');

    // Create Especialidades
    await session.run(`CREATE (:Especialidade {nome: 'Pediatra'})`);
    await session.run(`CREATE (:Especialidade {nome: 'Oftalmologista'})`);
    await session.run(`CREATE (:Especialidade {nome: 'Cardiologista'})`);

    // Create Medicos
    await session.run(`CREATE (:Medico {nome: 'Dr. João'})`);
    await session.run(`CREATE (:Medico {nome: 'Dra. Maria'})`);
    await session.run(`CREATE (:Medico {nome: 'Dr. José'})`);
    await session.run(`CREATE (:Medico {nome: 'Dra. Ana'})`);
    await session.run(`CREATE (:Medico {nome: 'Dr. Carlos'})`);
    await session.run(`CREATE (:Medico {nome: 'Dra. Sandra'})`);

    // Assign Especialidades to Medicos
    await session.run(`MATCH (m:Medico {nome: 'Dr. João'}), (e:Especialidade {nome: 'Pediatra'}) CREATE (m)-[:POSSUI_ESPECIALIDADE]->(e)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Maria'}), (e:Especialidade {nome: 'Pediatra'}) CREATE (m)-[:POSSUI_ESPECIALIDADE]->(e)`);
    await session.run(`MATCH (m:Medico {nome: 'Dr. José'}), (e:Especialidade {nome: 'Oftalmologista'}) CREATE (m)-[:POSSUI_ESPECIALIDADE]->(e)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Ana'}), (e:Especialidade {nome: 'Oftalmologista'}) CREATE (m)-[:POSSUI_ESPECIALIDADE]->(e)`);
    await session.run(`MATCH (m:Medico {nome: 'Dr. Carlos'}), (e:Especialidade {nome: 'Cardiologista'}) CREATE (m)-[:POSSUI_ESPECIALIDADE]->(e)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Sandra'}), (e:Especialidade {nome: 'Cardiologista'}) CREATE (m)-[:POSSUI_ESPECIALIDADE]->(e)`);

    // Create Hospitais
    await session.run(`CREATE (:Hospital {nome: 'Hospital Albert Einstein'})`);
    await session.run(`CREATE (:Hospital {nome: 'Hospital Sírio-Libanês'})`);
    await session.run(`CREATE (:Hospital {nome: 'Hospital do Coração'})`);
    await session.run(`CREATE (:Hospital {nome: 'Hospital 9 de Julho'})`);
    await session.run(`CREATE (:Hospital {nome: 'Hospital das Clínicas'})`);

    // Assign Medicos to Hospitais
    await session.run(`MATCH (m:Medico {nome: 'Dr. João'}), (h:Hospital {nome: 'Hospital Albert Einstein'}) CREATE (m)-[:ATENDE_EM]->(h)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Maria'}), (h:Hospital {nome: 'Hospital Albert Einstein'}) CREATE (m)-[:ATENDE_EM]->(h)`);
    await session.run(`MATCH (m:Medico {nome: 'Dr. José'}), (h:Hospital {nome: 'Hospital Sírio-Libanês'}) CREATE (m)-[:ATENDE_EM]->(h)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Ana'}), (h:Hospital {nome: 'Hospital do Coração'}) CREATE (m)-[:ATENDE_EM]->(h)`);
    await session.run(`MATCH (m:Medico {nome: 'Dr. Carlos'}), (h:Hospital {nome: 'Hospital 9 de Julho'}) CREATE (m)-[:ATENDE_EM]->(h)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Sandra'}), (h:Hospital {nome: 'Hospital das Clínicas'}) CREATE (m)-[:ATENDE_EM]->(h)`);

    // Create Planos de Saude
    await session.run(`CREATE (:PlanoDeSaude {nome: 'Amil'})`);
    await session.run(`CREATE (:PlanoDeSaude {nome: 'Bradesco Saúde'})`);
    await session.run(`CREATE (:PlanoDeSaude {nome: 'SulAmérica'})`);

    // Assign Medicos to Planos de Saude
    await session.run(`MATCH (m:Medico {nome: 'Dr. João'}), (p:PlanoDeSaude {nome: 'Amil'}) CREATE (m)-[:ATENDE_PLANO]->(p)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Maria'}), (p:PlanoDeSaude {nome: 'Amil'}) CREATE (m)-[:ATENDE_PLANO]->(p)`);
    await session.run(`MATCH (m:Medico {nome: 'Dr. José'}), (p:PlanoDeSaude {nome: 'Bradesco Saúde'}) CREATE (m)-[:ATENDE_PLANO]->(p)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Ana'}), (p:PlanoDeSaude {nome: 'Bradesco Saúde'}) CREATE (m)-[:ATENDE_PLANO]->(p)`);
    await session.run(`MATCH (m:Medico {nome: 'Dr. Carlos'}), (p:PlanoDeSaude {nome: 'SulAmérica'}) CREATE (m)-[:ATENDE_PLANO]->(p)`);
    await session.run(`MATCH (m:Medico {nome: 'Dra. Sandra'}), (p:PlanoDeSaude {nome: 'SulAmérica'}) CREATE (m)-[:ATENDE_PLANO]->(p)`);

    // Create Pacientes
    await session.run(`CREATE (:Paciente {nome: 'João da Silva'})`);
    await session.run(`CREATE (:Paciente {nome: 'Maria da Silva'})`);
    await session.run(`CREATE (:Paciente {nome: 'José da Silva'})`);
    await session.run(`CREATE (:Paciente {nome: 'Ana da Silva'})`);
    await session.run(`CREATE (:Paciente {nome: 'Carlos da Silva'})`);

    // Assign Planos de Saude to Pacientes
    await session.run(`MATCH (pa:Paciente {nome: 'João da Silva'}), (p:PlanoDeSaude {nome: 'Amil'}) CREATE (pa)-[:POSSUI_PLANO]->(p)`);
    await session.run(`MATCH (pa:Paciente {nome: 'Maria da Silva'}), (p:PlanoDeSaude {nome: 'Amil'}) CREATE (pa)-[:POSSUI_PLANO]->(p)`);
    await session.run(`MATCH (pa:Paciente {nome: 'José da Silva'}), (p:PlanoDeSaude {nome: 'Bradesco Saúde'}) CREATE (pa)-[:POSSUI_PLANO]->(p)`);
    await session.run(`MATCH (pa:Paciente {nome: 'Ana da Silva'}), (p:PlanoDeSaude {nome: 'Bradesco Saúde'}) CREATE (pa)-[:POSSUI_PLANO]->(p)`);
    await session.run(`MATCH (pa:Paciente {nome: 'Carlos da Silva'}), (p:PlanoDeSaude {nome: 'SulAmérica'}) CREATE (pa)-[:POSSUI_PLANO]->(p)`);

    // Create Consultas
    await session.run(`MATCH (p:Paciente {nome: 'João da Silva'}), (m:Medico {nome: 'Dr. João'}) CREATE (c:Consulta {data: '2025-01-10'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'Maria da Silva'}), (m:Medico {nome: 'Dra. Maria'}) CREATE (c:Consulta {data: '2025-01-11'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'José da Silva'}), (m:Medico {nome: 'Dr. José'}) CREATE (c:Consulta {data: '2025-01-12'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'Ana da Silva'}), (m:Medico {nome: 'Dra. Ana'}) CREATE (c:Consulta {data: '2025-01-13'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'Carlos da Silva'}), (m:Medico {nome: 'Dr. Carlos'}) CREATE (c:Consulta {data: '2025-01-14'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'João da Silva'}), (m:Medico {nome: 'Dr. Carlos'}) CREATE (c:Consulta {data: '2025-01-15'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'Maria da Silva'}), (m:Medico {nome: 'Dra. Sandra'}) CREATE (c:Consulta {data: '2025-01-16'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'José da Silva'}), (m:Medico {nome: 'Dr. João'}) CREATE (c:Consulta {data: '2025-01-17'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'Ana da Silva'}), (m:Medico {nome: 'Dra. Maria'}) CREATE (c:Consulta {data: '2025-01-18'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);
    await session.run(`MATCH (p:Paciente {nome: 'Carlos da Silva'}), (m:Medico {nome: 'Dr. José'}) CREATE (c:Consulta {data: '2025-01-19'})-[:REALIZADA_POR]->(m), (p)-[:FEZ_CONSULTA]->(c)`);

    console.log('Data created successfully!');
  } catch (error) {
    console.error(error);
  } finally {
    await session.close();
  }
};

const main = async () => {
  const connected = await waitForNeo4j();
  if (connected) {
    await createData();
  }
  await driver.close();
};

main();
