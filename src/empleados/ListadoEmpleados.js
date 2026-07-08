import axios from "axios";
import { useEffect, useState } from "react";
import { NumericFormat } from "react-number-format";

export const ListadoEmpleados = () => {

    const urlBase = "http://localhost:8080/rh-app/empleados";

    const [empleados, setEmpleados] = useState([]);

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        const resultado = await axios.get(urlBase);
        console.log("Resultado cargar empleados");
        console.log(resultado.data);
        setEmpleados(resultado.data);
    };

  return (
    <div className="container">
        <div className="container text-center" style={{margin: "30px"}}>
            <h3>Sistema de Recursos Humanos</h3>
        </div>

        <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
            <tr>
                <th scope="col">Id</th>
                <th scope="col">Empleado</th>
                <th scope="col">Departamento</th>
                <th scope="col">Sueldo</th>
            </tr>
        </thead>
        <tbody>
           {
            empleados && empleados.map((empleado, idx) => (
                 <tr key={empleado.idEmpleado}>
                    <th scope="row">{idx + 1}</th>
                    <td>{empleado.nombre}</td>
                    <td>{empleado.departamento}</td>
                    <td> 
                        <NumericFormat 
                            value={ empleado.sueldo } 
                            displayType={'text'} 
                            thousandSeparator=","
                            prefix={'$'}
                            decimalScale={2}
                            fixedDecimalScale
                        ></NumericFormat>
                    </td>
                </tr>
            ))
           }
        </tbody>
        </table>
    </div>
  )
}