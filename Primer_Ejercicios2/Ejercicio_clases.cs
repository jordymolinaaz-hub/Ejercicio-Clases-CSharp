// Programa principal
ClsPersona persona = new ClsPersona("Juan Pérez", "1234567890");
persona.Edad = 25;
persona.MostrarDatos();

// Clase
public class ClsPersona
{
    private string nombre = "";
    private string cedula = "";
    private int edad;

    public ClsPersona(string Nombres, string CedulaID)
    {
        nombre = Nombres;
        cedula = CedulaID;
    }

    public int Edad
    {
        set { edad = value; }
    }

    public void MostrarDatos()
    {
        Console.WriteLine($"Nombre: {nombre}");
        Console.WriteLine($"Cédula: {cedula}");
        Console.WriteLine($"Edad:   {edad}");
    }
}