const neo4j = require('neo4j-driver');

const driver = neo4j.driver('neo4j://localhost', neo4j.auth.basic('neo4j', 'password'));

const listDoctorsBySpecialty = async (specialtyName) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (m:Medico)-[:POSSUI_ESPECIALIDADE]->(e:Especialidade {nome: $specialtyName}) RETURN m.nome AS medicoNome`,
      { specialtyName }
    );
    console.log(`\n--- Médicos da especialidade: ${specialtyName} ---`);
    result.records.forEach(record => {
      console.log(record.get('medicoNome'));
    });
  } catch (error) {
    console.error(`Error listing doctors by specialty: ${error}`);
  } finally {
    await session.close();
  }
};

const findDoctorsByHealthPlan = async (healthPlanName) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (m:Medico)-[:ATENDE_PLANO]->(p:PlanoDeSaude {nome: $healthPlanName}) RETURN m.nome AS medicoNome`,
      { healthPlanName }
    );
    console.log(`\n--- Médicos que atendem o plano: ${healthPlanName} ---`);
    result.records.forEach(record => {
      console.log(record.get('medicoNome'));
    });
  } catch (error) {
    console.error(`Error finding doctors by health plan: ${error}`);
  } finally {
    await session.close();
  }
};

const listHospitalsAndDoctors = async () => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (h:Hospital)<-[:ATENDE_EM]-(m:Medico) RETURN h.nome AS hospitalNome, collect(m.nome) AS medicos`
    );
    console.log(`\n--- Hospitais e seus médicos ---`);
    result.records.forEach(record => {
      console.log(`Hospital: ${record.get('hospitalNome')}`);
      record.get('medicos').forEach(medico => {
        console.log(`  - ${medico}`);
      });
    });
  } catch (error) {
    console.error(`Error listing hospitals and doctors: ${error}`);
  } finally {
    await session.close();
  }
};

const getPatientConsultations = async (patientName) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (p:Paciente {nome: $patientName})-[:FEZ_CONSULTA]->(c:Consulta)-[:REALIZADA_POR]->(m:Medico) RETURN c.data AS data, m.nome AS medico`,
      { patientName }
    );
    console.log(`\n--- Consultas do paciente: ${patientName} ---`);
    result.records.forEach(record => {
      console.log(`Data: ${record.get('data')}, Médico: ${record.get('medico')}`);
    });
  } catch (error) {
    console.error(`Error getting patient consultations: ${error}`);
  } finally {
    await session.close();
  }
};

const listHospitalSpecialties = async (hospitalName) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (h:Hospital {nome: $hospitalName})<-[:ATENDE_EM]-(m:Medico)-[:POSSUI_ESPECIALIDADE]->(e:Especialidade) RETURN DISTINCT e.nome AS especialidade`,
      { hospitalName }
    );
    console.log(`\n--- Especialidades disponíveis no: ${hospitalName} ---`);
    result.records.forEach(record => {
      console.log(record.get('especialidade'));
    });
  } catch (error) {
    console.error(`Error listing hospital specialties: ${error}`);
  } finally {
    await session.close();
  }
};

const listDoctorsForPatient = async (patientName) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (p:Paciente {nome: $patientName})-[:POSSUI_PLANO]->(pl:PlanoDeSaude)<-[:ATENDE_PLANO]-(m:Medico) RETURN m.nome as medico`,
      { patientName }
    );
    console.log(`\n--- Médicos que podem atender o paciente: ${patientName} ---`);
    result.records.forEach(record => {
      console.log(record.get('medico'));
    });
  } catch (error) {
    console.error(`Error listing doctors for patient: ${error}`);
  } finally {
    await session.close();
  }
};

const countConsultationsByDoctor = async () => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (c:Consulta)-[:REALIZADA_POR]->(m:Medico) RETURN m.nome AS medico, count(c) AS totalConsultas`
    );
    console.log(`\n--- Total de consultas por médico ---`);
    result.records.forEach(record => {
      console.log(`Médico: ${record.get('medico')}, Total de Consultas: ${record.get('totalConsultas').low}`);
    });
  } catch (error) {
    console.error(`Error counting consultations by doctor: ${error}`);
  } finally {
    await session.close();
  }
};


const main = async () => {
  await listDoctorsBySpecialty('Pediatra');
  await findDoctorsByHealthPlan('Amil');
  await listHospitalsAndDoctors();
  await getPatientConsultations('João da Silva');
  await listHospitalSpecialties('Hospital Albert Einstein');
  await listDoctorsForPatient('João da Silva');
  await countConsultationsByDoctor();
  await driver.close();
};

main();