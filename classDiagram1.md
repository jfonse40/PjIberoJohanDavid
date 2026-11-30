```mermaid
classDiagram
class Usuario {
        +String idUsuario
        +String nombre
        +String documento
        +String email
        +autenticarse()
        +consultarSaldo()
    }

    class ContenedorInteligente {
        +String idContenedor
        +String ubicacion
        +Boolean estadoOperativo
        +Float capacidadActual
        +Float pesoRegistrado
        +validarEstatus()
        +pesorResiduo()
        +desbloquearCompuerta()
    }

    class Deposito {
        +String idDeposito
        +DateTime fechaHora
        +Float pesoKilos
        +String tipoResiduo
        +Boolean depositoValido
        +registrarDeposito()
        +calcularRecompensa() Float
    }

    class BilleteraVirtual {
        +String idWallet
        +Float saldoActual
        +DateTime fechaUltimaActualizacion
        +acreditarFondos(Float monto)
        +transferirFondos(Float monto, String destino)
    }

    class TransaccionIncentivo {
        +String idTransaccion
        +DateTime fecha
        +Float montoIncentivo
        +String estadoTransaccion
        +procesarPago()
        +generarComprobante()
    }

    class SistemaGestion {
        +validarIdentidadUsuario()
        +calcularTarifaCompensacion(Float peso) Float
        +monitorearNivelContenedor()
    }

    Usuario "1" -- "1" BilleteraVirtual : posee >
    Usuario "1" -- "0..*" Deposito : realiza >
    ContenedorInteligente "1" -- "0..*" Deposito : recibe >
    Deposito "1" -- "1" TransaccionIncentivo : genera >
    TransaccionIncentivo "1" -- "1" BilleteraVirtual : acredita en >
    SistemaGestion "1" -- "0..*" ContenedorInteligente : monitorea >
    SistemaGestion "1" -- "0..*" TransaccionIncentivo : gestiona >
    ```