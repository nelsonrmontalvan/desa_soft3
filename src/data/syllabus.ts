export interface SessionContent {
  metafora: string;
  conceptos: string;
  caracteristicas: string[];
  usoActual: string;
  ventajas: string[];
  desventajas: string[];
  codigoJava: string;
  practicas: string[];
}

export interface Session {
  dia: 'Lunes' | 'Miércoles';
  tema: string;
  contenido: SessionContent;
}

export interface Week {
  numero: number;
  rangoFecha: string;
  sesiones: Session[];
  esEspecial?: boolean;
  notaEspecial?: string;
}

export const syllabusData: Week[] = [
  {
    numero: 1,
    rangoFecha: "09 - 14 MAR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Introducción y Genéricos (Métodos)",
        contenido: {
          metafora: "Imagina una caja de herramientas universal que se ajusta automáticamente al tamaño de cualquier tornillo que intentes apretar.",
          conceptos: "Los genéricos (Generics) son una de las características más potentes de Java. Permiten que los métodos operen sobre objetos de diversos tipos mientras proporcionan seguridad de tipos en tiempo de compilación. Un concepto clave es el 'Type Erasure' (Borrido de Tipos): Java elimina la información de los tipos genéricos al compilar para mantener la compatibilidad con versiones antiguas, lo que significa que en tiempo de ejecución, el JVM no sabe si una lista es de Strings o Integers, pero el compilador ya se aseguró de que sea seguro.",
          caracteristicas: [
            "Tipado fuerte: Evita errores de ClassCastException en tiempo de ejecución.",
            "Parámetros de tipo: Uso de letras estándar como T (Type), E (Element), K (Key), V (Value).",
            "Métodos Estáticos Genéricos: Pueden ser llamados sin instanciar la clase.",
            "Inferencia de tipos: El compilador deduce el tipo basándose en los argumentos pasados."
          ],
          usoActual: "Caso Real: En sistemas de procesamiento de pagos como Stripe o PayPal, se usan métodos genéricos para manejar diferentes tipos de transacciones (Crédito, Débito, Crypto) con un solo flujo lógico. También es fundamental en librerías como Jackson o Gson para convertir cualquier JSON en un objeto Java específico sin escribir un convertidor para cada clase.",
          ventajas: [
            "Reutilización masiva de código: Un solo método para infinitos tipos.",
            "Código más limpio: Menos 'if-else' o 'instanceof' para verificar tipos.",
            "Documentación implícita: El código le dice al desarrollador exactamente qué esperar."
          ],
          desventajas: [
            "No soporta tipos primitivos (int, double) debido al Type Erasure; requiere Wrappers (Integer, Double).",
            "Complejidad visual: La sintaxis de diamantes <T> puede ser confusa al inicio.",
            "No se pueden crear instancias de T (new T()) ni arreglos de T (new T[10])."
          ],
          codigoJava: `public class Utils {\n    // Método genérico para imprimir cualquier arreglo\n    public static <E> void imprimirArreglo(E[] elementos) {\n        for (E elemento : elementos) {\n            System.out.printf("%s ", elemento);\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        Integer[] enteros = {1, 2, 3, 4, 5};\n        String[] palabras = {"Hola", "Estudiantes", "UCR"};\n\n        imprimirArreglo(enteros);\n        imprimirArreglo(palabras);\n    }\n}`,
          practicas: [
            "Crea un método genérico llamado 'comparar' que reciba dos objetos y devuelva el que sea 'mayor' (pista: usa la interfaz Comparable<T>).",
            "Implementa un método genérico que reciba una lista de cualquier tipo y devuelva la lista invertida."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Genéricos (Clases)",
        contenido: {
          metafora: "Un contenedor de transporte marítimo: no importa si lleva autos, ropa o comida, el contenedor se maneja de la misma forma por la grúa.",
          conceptos: "Una clase genérica es un molde que no define el tipo de dato de sus atributos hasta que se crea el objeto. Esto permite crear estructuras de datos personalizadas (como pilas, colas o listas) que son totalmente seguras y flexibles. Es vital entender los 'Wildcards' (?): '<? extends T>' permite leer elementos de tipo T o sus hijos (covarianza), mientras que '<? super T>' permite escribir elementos de tipo T o sus padres (contravarianza).",
          caracteristicas: [
            "Instanciación flexible: Box<String> b = new Box<>();",
            "Restricciones (Bounded Types): Puedes limitar el tipo con <T extends Number>.",
            "Múltiples parámetros: Map<K, V> es el ejemplo clásico.",
            "Wildcards: Uso de '?' para representar tipos desconocidos con límites superiores o inferiores."
          ],
          usoActual: "Caso Real: Spring Data JPA usa clases genéricas para sus 'Repositories'. Una interfaz 'CrudRepository<T, ID>' define métodos como save() o findById() que funcionan para cualquier entidad (Usuario, Producto, Pedido) simplemente pasando el tipo de la clase y su ID.",
          ventajas: [
            "Centralización de la lógica: Si cambias cómo se guarda un dato, se cambia para todos los tipos.",
            "Seguridad absoluta: El compilador no te dejará meter un 'Gato' en una lista de 'Perros'.",
            "Elimina la necesidad de 'Casting' manual al recuperar objetos."
          ],
          desventajas: [
            "Limitaciones en tiempo de ejecución: No puedes hacer 'new T()' debido a que Java borra el tipo al compilar.",
            "Dificultad con arreglos: No se pueden crear arreglos de tipos genéricos directamente.",
            "Sobrecarga cognitiva: Entender la diferencia entre T, ? extends T y ? super T toma tiempo."
          ],
          codigoJava: `public class Almacen<T> {\n    private T objeto;\n    public void set(T objeto) { this.objeto = objeto; }\n    public T get() { return objeto; }\n\n    public static void main(String[] args) {\n        Almacen<String> nombre = new Almacen<>();\n        nombre.set("Nelson");\n        System.out.println("Guardado: " + nombre.get());\n    }\n}`,
          practicas: [
            "Implementa una clase 'Resultado<T>' que tenga dos atributos: un booleano 'exito' y un objeto 'dato' de tipo T. Úsala para simular una respuesta de una base de datos.",
            "Crea una clase genérica 'Pila<T>' que implemente los métodos push() y pop() usando una lista interna."
          ]
        }
      }
    ]
  },
  {
    numero: 2,
    rangoFecha: "16 - 21 MAR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Estructuras de Datos: Arreglos e Iteradores",
        contenido: {
          metafora: "Un bibliotecario recorriendo un pasillo: los libros están en estantes fijos (Arreglos), y el bibliotecario usa un carrito para pasar uno por uno sin perderse (Iteradores).",
          conceptos: "Los Arreglos son colecciones de tamaño fijo que almacenan elementos del mismo tipo en posiciones contiguas de memoria, lo que los hace extremadamente rápidos debido a la 'localidad de caché'. Los Iteradores son objetos que permiten recorrer cualquier colección (como una lista o un set) de forma secuencial sin necesidad de conocer cómo están guardados los datos internamente, siguiendo el patrón de diseño 'Iterator'.",
          caracteristicas: [
            "Acceso aleatorio: Puedes ir directo al índice 5 en un arreglo en tiempo constante O(1).",
            "Abstracción de recorrido: El iterador oculta la complejidad del 'for' tradicional.",
            "Seguridad: Los iteradores permiten eliminar elementos de forma segura mientras recorres, evitando la ConcurrentModificationException.",
            "Memoria contigua: Los arreglos son la estructura más eficiente en uso de memoria."
          ],
          usoActual: "Caso Real: Los motores de videojuegos (como Unity o Unreal, aunque usemos Java para lógica) procesan arreglos de vértices 3D masivos. Usan iteradores para aplicar filtros de iluminación o física a cada punto sin exponer la estructura interna del motor gráfico.",
          ventajas: [
            "Arreglos: Máxima velocidad de lectura por índice y eficiencia de memoria.",
            "Iteradores: Código más limpio, desacoplado y compatible con el bucle 'for-each'."
          ],
          desventajas: [
            "Arreglos: No pueden cambiar de tamaño una vez creados; insertar en el medio es costoso O(n).",
            "Iteradores: Generalmente solo permiten ir hacia adelante (unidireccionales) y no permiten acceso aleatorio."
          ],
          codigoJava: `import java.util.*;\n\npublic class Recorrido {\n    public static void main(String[] args) {\n        String[] nombres = {"Java", "Python", "C++"};\n        List<String> lista = Arrays.asList(nombres);\n\n        // Uso de Iterador\n        Iterator<String> it = lista.iterator();\n        while(it.hasNext()) {\n            System.out.println("Lenguaje: " + it.next());\n        }\n    }\n}`,
          practicas: [
            "Crea un arreglo de 100 números aleatorios y usa un Iterador para mostrar solo aquellos que sean números primos.",
            "Implementa un método que reciba un Iterador y devuelva la suma de todos los elementos (asumiendo que son números)."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Listas y Colecciones Dinámicas",
        contenido: {
          metafora: "Una cadena de clips: puedes enganchar uno nuevo en cualquier parte, quitar uno del medio o alargarla tanto como necesites sin tener que comprar una cadena nueva.",
          conceptos: "A diferencia de los arreglos, las Listas (ArrayList, LinkedList) en Java son dinámicas. ArrayList usa un arreglo interno que se redimensiona (típicamente al 150% de su capacidad) cuando se llena. LinkedList usa una estructura de nodos doblemente enlazados. Forman parte del 'Java Collections Framework', una arquitectura unificada que permite tratar diferentes estructuras de datos bajo una misma interfaz (List).",
          caracteristicas: [
            "ArrayList: Basada en arreglos, rápida para leer (O(1)), lenta para insertar en el medio (O(n)).",
            "LinkedList: Basada en nodos, rápida para insertar/eliminar en los extremos (O(1)), lenta para buscar por índice (O(n)).",
            "Orden garantizado: Los elementos se mantienen en el orden en que fueron insertados.",
            "Permite duplicados y valores nulos."
          ],
          usoActual: "Caso Real: El 'Feed' de Instagram o Facebook es una lista dinámica. Conforme haces scroll, la aplicación añade nuevos objetos 'Post' al final. Se prefiere ArrayList para el feed porque la lectura (scroll) es mucho más frecuente que la eliminación de posts en el medio.",
          ventajas: [
            "Flexibilidad total de tamaño: No te preocupas por el límite de memoria inicial.",
            "Métodos potentes: sort(), shuffle(), reverse() y binarySearch() incluidos en la clase Collections."
          ],
          desventajas: [
            "Mayor consumo de memoria que un arreglo simple (debido a la gestión dinámica o los punteros de nodos).",
            "Rendimiento variable: elegir el tipo de lista incorrecto puede ralentizar tu app drásticamente (ej: usar LinkedList para búsquedas frecuentes)."
          ],
          codigoJava: `List<String> carrito = new ArrayList<>();\ncarrito.add("Laptop");\ncarrito.add("Mouse");\n\n// Insertar en posición específica\ncarrito.add(1, "Teclado"); \n\nSystem.out.println("Items: " + carrito.size());\nSystem.out.println("¿Tiene Mouse? " + carrito.contains("Mouse"));`,
          practicas: [
            "Simula un sistema de turnos de un banco usando una LinkedList (Pista: usa addLast() y removeFirst()).",
            "Crea un ArrayList de objetos 'Estudiante' y ordénalos por su promedio usando Collections.sort()."
          ]
        }
      }
    ]
  },
  {
    numero: 3,
    rangoFecha: "23 - 28 MAR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Principios SOLID (I): SRP, OCP y LSP",
        contenido: {
          metafora: "Un equipo de fútbol: el portero solo ataja, el delantero solo mete goles (SRP). Si el portero se lesiona, cualquier otro portero puede suplirlo sin cambiar la estrategia (LSP).",
          conceptos: "SOLID son 5 principios para crear software robusto. SRP (Responsabilidad Única): Una clase debe tener una sola razón para cambiar. OCP (Abierto/Cerrado): Las entidades de software deben estar abiertas a la extensión pero cerradas a la modificación. LSP (Sustitución de Liskov): Si S es un subtipo de T, los objetos de tipo T pueden ser reemplazados por objetos de tipo S sin alterar las propiedades del programa. Esto evita el uso de 'instanceof' para verificar tipos en jerarquías.",
          caracteristicas: [
            "Alta Cohesión: El código está enfocado en una sola tarea.",
            "Extensibilidad: Añadir funciones no requiere tocar el código que ya funciona.",
            "Jerarquías lógicas: Las subclases realmente 'son un' tipo de la superclase.",
            "Facilidad de Testing: Clases pequeñas son más fáciles de probar."
          ],
          usoActual: "Caso Real: La arquitectura de microservicios de Amazon. Cada microservicio cumple con el SRP (uno maneja pagos, otro inventario, otro usuarios). Si Amazon quiere añadir un nuevo método de pago, extiende el sistema (OCP) sin riesgo de romper el inventario existente.",
          ventajas: [
            "Código que no da miedo tocar: Sabes que los cambios están aislados.",
            "Facilita el trabajo en equipo: Menos conflictos en Git al trabajar en archivos diferentes.",
            "Mantenimiento a largo plazo: El software no se vuelve 'frágil' con el tiempo."
          ],
          desventajas: [
            "Curva de aprendizaje: Requiere cambiar la forma de pensar de 'hacer que funcione' a 'hacer que sea mantenible'.",
            "Explosión de clases: Al principio parece que hay demasiados archivos pequeños.",
            "Sobre-ingeniería: Aplicar SOLID a scripts simples puede ser contraproducente."
          ],
          codigoJava: `// Ejemplo LSP: Si un método acepta 'Ave', \n// debería funcionar con 'Pato' y 'Águila'.\n// Si 'Avestruz' no vuela, no debería heredar de 'AveVoladora'.\n\ninterface Ave { void comer(); }\ninterface AveVoladora extends Ave { void volar(); }\n\nclass Pato implements AveVoladora {\n    public void comer() { /*...*/ }\n    public void volar() { /*...*/ }\n}`,
          practicas: [
            "Toma una clase que guarde datos en un archivo e imprima un reporte, y divídela en dos clases siguiendo el SRP.",
            "Diseña una jerarquía de 'Medios de Pago' (Tarjeta, PayPal, Bitcoin) que cumpla con el principio OCP."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Principios SOLID (II): ISP, DIP y Ley de Demeter",
        contenido: {
          metafora: "No le pidas a un pez que vuele (ISP). No hables con extraños, solo con tus amigos cercanos (Demeter). No construyas tu casa sobre arena, usa cimientos sólidos (DIP).",
          conceptos: "ISP (Segregación de Interfaces): Los clientes no deben ser obligados a depender de interfaces que no usan; es mejor muchas interfaces pequeñas que una 'gorda'. DIP (Inversión de Dependencias): Los módulos de alto nivel no deben depender de los de bajo nivel; ambos deben depender de abstracciones. Ley de Demeter: 'No hables con extraños', minimiza el conocimiento que un objeto tiene sobre la estructura interna de otros.",
          caracteristicas: [
            "Desacoplamiento total: La lógica de negocio no conoce los detalles de la base de datos o la UI.",
            "Interfaces específicas: Cada cliente recibe solo los métodos que necesita.",
            "Encapsulamiento estricto: Se evitan cadenas largas de llamadas como a.getB().getC().do().",
            "Inyección de Dependencias: El patrón principal para implementar DIP."
          ],
          usoActual: "Caso Real: El framework Spring Boot se basa casi totalmente en DIP. Cuando usas @Autowired, el framework 'inyecta' la implementación necesaria. También se ve en Android: los Listeners (como OnClickListener) son interfaces segregadas (ISP) para que no tengas que implementar eventos de teclado si solo quieres el clic.",
          ventajas: [
            "Testabilidad extrema: Puedes sustituir la base de datos real por un 'Mock' en segundos.",
            "Flexibilidad: Puedes cambiar de una base de datos SQL a una NoSQL sin tocar la lógica de negocio.",
            "Código más legible y menos propenso a errores de 'NullPointerException'."
          ],
          desventajas: [
            "Abstracción excesiva: Puede ser difícil seguir el flujo del programa si hay demasiadas interfaces.",
            "Configuración inicial: Requiere configurar contenedores de inversión de control (IoC).",
            "Complejidad en la depuración: A veces no sabes qué implementación exacta se está usando en tiempo de ejecución."
          ],
          codigoJava: `// Ejemplo DIP: El motor depende de una interfaz, no de una marca.\ninterface Motor { void arrancar(); }\n\nclass Auto {\n    private Motor motor; // Depende de la abstracción\n    public Auto(Motor m) { this.motor = m; }\n    void iniciar() { motor.arrancar(); }\n}`,
          practicas: [
            "Aplica ISP a una interfaz 'Multifuncional' que tiene print(), scan() y fax(), para que una impresora sencilla no tenga que implementar fax().",
            "Refactoriza un código que hace 'objeto.getA().getB().hacerAlgo()' siguiendo la Ley de Demeter."
          ]
        }
      }
    ]
  },
  {
    numero: 4,
    rangoFecha: "30 MAR - 04 ABR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Recursividad: Conceptos y Aplicaciones",
        contenido: {
          metafora: "Un juego de muñecas rusas (Matrioshkas): abres una y dentro hay otra igual pero más pequeña, hasta que llegas a la última que ya no se puede abrir.",
          conceptos: "La recursividad es una técnica donde un método se llama a sí mismo para resolver un problema dividiéndolo en subproblemas idénticos pero más pequeños. Es fundamental entender la 'Pila de Llamadas' (Stack): cada llamada recursiva 'espera' a la siguiente, ocupando memoria. Un concepto avanzado es la 'Memoización', que guarda resultados de llamadas previas para evitar cálculos repetidos (optimización de programación dinámica).",
          caracteristicas: [
            "Caso Base: La condición de parada obligatoria.",
            "Caso Recursivo: La llamada que reduce el problema hacia el caso base.",
            "Stack Frame: Cada llamada crea un nuevo contexto en la memoria RAM.",
            "Elegancia matemática: Muchos algoritmos se expresan mejor de forma recursiva."
          ],
          usoActual: "Caso Real: Los algoritmos de búsqueda y ordenamiento de Google (como QuickSort o MergeSort) son recursivos por naturaleza. También se usa en el procesamiento de documentos XML o JSON, donde un objeto puede contener otros objetos del mismo tipo indefinidamente.",
          ventajas: [
            "Código mucho más corto y legible para problemas jerárquicos (árboles, grafos).",
            "Facilita la implementación de algoritmos 'Divide y Vencerás'.",
            "Ideal para recorrer estructuras de datos no lineales."
          ],
          desventajas: [
            "Riesgo de StackOverflowError si la profundidad es excesiva.",
            "Consumo de memoria: Cada llamada añade un marco a la pila.",
            "Rendimiento: A menudo es más lenta que la versión iterativa debido a la sobrecarga de llamadas a métodos."
          ],
          codigoJava: `public class Recursion {\n    public static int factorial(int n) {\n        if (n == 1) return 1; // Caso Base\n        return n * factorial(n - 1); // Caso Recursivo\n    }\n\n    public static void main(String[] args) {\n        System.out.println("Factorial de 5: " + factorial(5));\n    }\n}`,
          practicas: [
            "Escribe un método recursivo para calcular el n-ésimo número de la serie de Fibonacci.",
            "Implementa un método recursivo que sume todos los dígitos de un número entero (ej: 123 -> 6)."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Recursividad Avanzada y Backtracking",
        contenido: {
          metafora: "Resolver un laberinto: avanzas por un camino hasta que chocas con una pared, luego retrocedes al último cruce y pruebas un camino diferente.",
          conceptos: "El Backtracking es una estrategia recursiva para encontrar soluciones explorando todas las posibilidades. Si una opción no lleva a la solución, se 'deshace' el último paso y se intenta otra alternativa.",
          caracteristicas: [
            "Exploración exhaustiva.",
            "Poda (Pruning): Descartar caminos que no llevan a la solución para ahorrar tiempo.",
            "Estado compartido: Se suele pasar una estructura que guarda el progreso."
          ],
          usoActual: "Caso Real: Los motores de IA para juegos como el Ajedrez o el Sudoku. La computadora prueba miles de movimientos futuros usando backtracking para elegir el que le dé más ventaja.",
          ventajas: [
            "Garantiza encontrar la solución si esta existe.",
            "Ideal para problemas de optimización y combinatoria."
          ],
          desventajas: [
            "Costo computacional altísimo (exponencial).",
            "Difícil de implementar correctamente sin errores de lógica."
          ],
          codigoJava: `// Ejemplo conceptual de Backtracking (Pseudocódigo Java)\nvoid resolver(Estado actual) {\n    if (esMeta(actual)) { reportarSolucion(); return; }\n    for (Opcion o : opcionesPosibles) {\n        if (esValida(o)) {\n            aplicar(o);\n            resolver(nuevoEstado);\n            deshacer(o); // ¡Backtrack!\n        }\n    }\n}`,
          practicas: [
            "Implementa el problema de las 'N Reinas' en un tablero de ajedrez pequeño (4x4).",
            "Crea un programa que encuentre todas las combinaciones posibles de una cadena de texto (permutaciones)."
          ]
        }
      }
    ]
  },
  {
    numero: 5,
    rangoFecha: "06 - 11 ABR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Patrones de Diseño (Creacionales y Estructurales)",
        contenido: {
          metafora: "Un manual de arquitectura: no inventas cómo hacer una columna cada vez, sigues un plano que ya ha demostrado ser resistente en miles de edificios.",
          conceptos: "Los patrones de diseño son soluciones estandarizadas a problemas comunes. Los Creacionales (Singleton, Factory, Builder) controlan el 'cómo' y 'cuándo' se crean los objetos. Los Estructurales (Adapter, Decorator, Proxy) definen cómo se componen las clases para formar estructuras más grandes. El patrón 'Builder' es especialmente útil en Java para crear objetos complejos con muchos parámetros opcionales sin usar constructores gigantes.",
          caracteristicas: [
            "Abstracción: Ocultan la complejidad de la lógica interna.",
            "Lenguaje común: Permiten que los desarrolladores se entiendan diciendo 'Usa un Singleton' en lugar de explicar toda la lógica.",
            "Desacoplamiento: Facilitan cambiar componentes sin afectar al resto del sistema.",
            "Reutilización: Patrones probados reducen errores de diseño."
          ],
          usoActual: "Caso Real: Amazon usa el patrón 'Factory' para despachar pedidos. Dependiendo del peso y destino, la Factory crea un objeto 'EnvíoDron', 'EnvíoCamión' o 'EnvíoAvión'. El código principal solo sabe que tiene un 'Envío' y llama a entregar(), sin importarle el medio.",
          ventajas: [
            "Código altamente mantenible y escalable.",
            "Reduce la duplicidad de lógica de creación.",
            "Facilita la integración de sistemas legados (viejos) con sistemas nuevos usando Adapters."
          ],
          desventajas: [
            "Complejidad innecesaria: No todos los problemas necesitan un patrón (KISS: Keep It Simple, Stupid).",
            "Verbocidad: Algunos patrones requieren crear muchas clases e interfaces adicionales.",
            "Mal uso: Aplicar un patrón por 'moda' sin que el problema lo requiera."
          ],
          codigoJava: `// Patrón Singleton (Instancia única)\npublic class DatabaseConnector {\n    private static DatabaseConnector instance;\n    private DatabaseConnector() { /* Conexión pesada */ }\n\n    public static DatabaseConnector getInstance() {\n        if (instance == null) {\n            instance = new DatabaseConnector();\n        }\n        return instance;\n    }\n}`,
          practicas: [
            "Implementa el patrón 'Adapter' para que una clase antigua que imprime en consola pueda ser usada por un sistema nuevo que espera una interfaz de 'Logger' moderno.",
            "Crea una 'Factory' de figuras geométricas que devuelva instancias de Círculo, Cuadrado o Triángulo basándose en un parámetro de entrada."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Arquitectura N-Capas y MVC",
        contenido: {
          metafora: "Un restaurante de lujo: El cliente (Vista) pide al mesero (Controlador), quien lleva la orden al chef (Lógica de Negocio), quien saca ingredientes de la despensa (Capa de Datos).",
          conceptos: "La Arquitectura N-Capas separa las responsabilidades en niveles: Presentación, Lógica de Negocio y Acceso a Datos. El Modelo-Vista-Controlador (MVC) es un patrón arquitectónico que separa los datos (Modelo), la interfaz (Vista) y la lógica de control (Controlador). En Java moderno, esto se ve reflejado en Spring MVC, donde los Controladores manejan las rutas web y los Servicios manejan la lógica pesada.",
          caracteristicas: [
            "Independencia de Capas: Puedes cambiar la UI de Swing a Web sin tocar la lógica de negocio.",
            "Mantenibilidad: Los errores son fáciles de localizar (¿Es un error de SQL? Capa de Datos. ¿Es un error visual? Capa de Vista).",
            "Paralelismo: Diferentes equipos pueden trabajar en diferentes capas simultáneamente.",
            "Seguridad: La capa de datos puede estar protegida detrás de la capa de lógica."
          ],
          usoActual: "Caso Real: Netflix o Spotify. La 'Vista' es la app en tu TV o celular. El 'Controlador' recibe tus clics. La 'Lógica' decide qué recomendarte. Los 'Datos' están en bases de datos masivas. Si Netflix cambia su algoritmo de recomendación, no necesitas actualizar tu app de TV, porque solo cambió la capa de Lógica en el servidor.",
          ventajas: [
            "Escalabilidad: Puedes poner cada capa en un servidor diferente para manejar más tráfico.",
            "Reutilización: La misma capa de lógica puede servir a una web, una app móvil y un reloj inteligente.",
            "Facilidad de Testing: Puedes probar la lógica de negocio sin necesidad de una interfaz gráfica."
          ],
          desventajas: [
            "Latencia: El paso de información entre capas puede añadir un pequeño retraso.",
            "Complejidad de desarrollo: Requiere más tiempo de diseño y más archivos iniciales.",
            "Dificultad en proyectos pequeños: Puede ser 'demasiada medicina' para una app simple."
          ],
          codigoJava: `// Ejemplo de flujo MVC\nclass UsuarioModel { String nombre = "Juan"; }\n\nclass UsuarioView {\n    void imprimirDetalles(String n) { System.out.println("Usuario: " + n); }\n}\n\nclass UsuarioController {\n    private UsuarioModel model = new UsuarioModel();\n    private UsuarioView view = new UsuarioView();\n    \n    void actualizarVista() { view.imprimirDetalles(model.nombre); }\n}`,
          practicas: [
            "Diseña la estructura de carpetas para un sistema de biblioteca usando N-Capas: identifica qué clases irían en 'Data', cuáles en 'Logic' y cuáles en 'UI'.",
            "Implementa un pequeño sistema de 'Login' siguiendo el patrón MVC, donde el Modelo valide las credenciales y el Controlador decida qué vista mostrar."
          ]
        }
      }
    ]
  },
  {
    numero: 6,
    rangoFecha: "13 - 18 ABR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Hilos (Threads): Creación y Ciclo de Vida",
        contenido: {
          metafora: "Un chef con varios ayudantes: mientras uno pica cebolla, otro hierve el agua y otro atiende el teléfono. Todos trabajan al mismo tiempo para sacar el plato rápido.",
          conceptos: "Un hilo es la unidad más pequeña de ejecución en un programa. Java permite el 'Multithreading', lo que significa realizar varias tareas simultáneamente. Es vital entender que Java mapea sus hilos directamente a hilos del Sistema Operativo. Un concepto moderno es el uso de 'Virtual Threads' (disponibles desde Java 21), que permiten manejar millones de tareas con un consumo de recursos mínimo comparado con los hilos tradicionales.",
          caracteristicas: [
            "Concurrencia vs Paralelismo: Concurrencia es manejar muchas tareas a la vez; paralelismo es ejecutarlas físicamente al mismo tiempo en diferentes núcleos.",
            "Estados del hilo: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.",
            "Prioridades y Daemon Threads: Hilos que corren en segundo plano y no impiden que el JVM se cierre.",
            "ExecutorService: La forma moderna de gestionar hilos mediante pools, evitando la creación manual constante."
          ],
          usoActual: "Caso Real: Google Chrome o IntelliJ IDEA. Cada pestaña o cada proceso de indexación de código corre en un hilo (o proceso) separado. Esto permite que puedas seguir escribiendo código mientras el IDE analiza tus archivos en segundo plano sin que la interfaz se 'congele'.",
          ventajas: [
            "Máximo aprovechamiento de procesadores multi-núcleo.",
            "Responsividad: La interfaz de usuario (UI) se mantiene fluida mientras se realizan cálculos pesados.",
            "Eficiencia en servidores web para manejar múltiples peticiones simultáneas."
          ],
          desventajas: [
            "Complejidad de depuración: Los errores de sincronización son intermitentes y difíciles de encontrar.",
            "Context Switching: Cambiar entre demasiados hilos puede ralentizar el sistema por la sobrecarga del SO.",
            "Consumo de memoria: Cada hilo tradicional reserva aproximadamente 1MB de stack."
          ],
          codigoJava: `// Creación de hilo mediante Runnable\npublic class MiTarea implements Runnable {\n    public void run() {\n        System.out.println("Hilo ejecutándose en segundo plano...");\n    }\n\n    public static void main(String[] args) {\n        Thread hilo = new Thread(new MiTarea());\n        hilo.start(); // ¡Importante! start() inicia el hilo, no run()\n        System.out.println("Hilo principal sigue trabajando...");\n    }\n}`,
          practicas: [
            "Crea un programa que inicie dos hilos: uno que imprima números del 1 al 10 y otro que imprima letras de la A a la J. Observa cómo se mezclan en la consola.",
            "Implementa un temporizador de cuenta regresiva que corra en un hilo separado para no bloquear la entrada del usuario en el hilo principal."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Hilos (Threads): Sincronización y Regiones Críticas",
        contenido: {
          metafora: "Un baño público: solo una persona puede entrar a la vez. Si alguien está adentro, pone el cerrojo (Lock) y los demás deben esperar en fila hasta que el cerrojo se abra.",
          conceptos: "Cuando varios hilos intentan modificar el mismo dato al mismo tiempo, ocurre una 'Condición de Carrera' (Race Condition). La Sincronización asegura que solo un hilo acceda a una 'Región Crítica' de código a la vez. Es crucial entender el concepto de 'Monitor' y 'Intrinsic Lock': cada objeto en Java tiene un cerrojo interno que se activa con la palabra clave 'synchronized'.",
          caracteristicas: [
            "Palabra clave 'synchronized': Bloquea un método o bloque de código usando el cerrojo del objeto.",
            "Volatile: Asegura que los cambios en una variable sean visibles para todos los hilos inmediatamente.",
            "ReentrantLock: Una alternativa más flexible a synchronized que permite intentos de bloqueo con tiempo de espera (tryLock).",
            "AtomicVariables: Clases como AtomicInteger que realizan operaciones seguras sin necesidad de bloqueos pesados."
          ],
          usoActual: "Caso Real: Sistemas de reserva de aerolíneas o entradas para conciertos (como Ticketmaster). Si dos personas intentan comprar el último asiento al mismo milisegundo, la sincronización garantiza que solo una transacción sea exitosa, evitando la 'sobreventa' de un mismo recurso.",
          ventajas: [
            "Integridad de datos: Evita que los datos queden en un estado inconsistente.",
            "Orden y previsibilidad en sistemas concurrentes complejos."
          ],
          desventajas: [
            "Deadlocks (Bloqueos Mutuos): Dos hilos se bloquean entre sí esperando recursos que el otro tiene.",
            "Starvation: Un hilo nunca obtiene acceso al recurso porque otros hilos con más prioridad lo acaparan.",
            "Rendimiento: El exceso de sincronización elimina los beneficios del multihilo al forzar una ejecución secuencial."
          ],
          codigoJava: `public class CuentaBancaria {\n    private int saldo = 100;\n\n    // synchronized evita que dos hilos retiren dinero a la vez\n    public synchronized void retirar(int monto) {\n        if (saldo >= monto) {\n            saldo -= monto;\n            System.out.println("Retiro exitoso. Saldo: " + saldo);\n        }\n    }\n}`,
          practicas: [
            "Crea un contador compartido por 5 hilos y usa 'synchronized' para asegurar que el valor final sea exactamente el esperado.",
            "Simula un sistema de inventario donde varios hilos 'venden' productos y verifica que nunca se venda más de lo que hay en stock."
          ]
        }
      }
    ]
  },
  {
    numero: 7,
    rangoFecha: "20 - 25 ABR",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Redes: Conceptos y Sockets TCP",
        contenido: {
          metafora: "Una llamada telefónica: marcas un número (IP y Puerto), la otra persona contesta, y se establece un canal directo y seguro donde ambos saben que el otro está escuchando.",
          conceptos: "TCP (Transmission Control Protocol) es un protocolo orientado a la conexión que garantiza que los datos lleguen completos, en orden y sin errores mediante un proceso de 'Acuñamiento' (Handshake) y confirmaciones (ACK). Los Sockets son la abstracción que permite a Java comunicarse a través de la red usando direcciones IP y Puertos específicos.",
          caracteristicas: [
            "Handshake de 3 vías: Sincronización, Respuesta y Confirmación.",
            "Control de flujo y congestión: TCP ajusta la velocidad según la calidad de la red.",
            "Streams de entrada/salida: Se trata la conexión como si fuera un archivo (InputStream/OutputStream).",
            "Timeouts: Configuración necesaria para evitar que un programa espere eternamente a un servidor caído."
          ],
          usoActual: "Caso Real: WhatsApp Web o sistemas de Home Banking. Cuando envías una transferencia, se usa TCP para asegurar que cada bit de la transacción llegue intacto. Si la red falla, TCP intenta retransmitir los paquetes perdidos automáticamente hasta que la conexión sea exitosa o se agote el tiempo.",
          ventajas: [
            "Fiabilidad: El programador no tiene que preocuparse por la pérdida de paquetes.",
            "Orden: Los datos se entregan a la aplicación en la misma secuencia en que se enviaron."
          ],
          desventajas: [
            "Sobrecarga (Overhead): Las cabeceras de TCP y las confirmaciones consumen más ancho de banda.",
            "Latencia: No es ideal para aplicaciones de tiempo real extremo (como juegos de disparos) debido al tiempo de espera por confirmaciones."
          ],
          codigoJava: `// Servidor TCP Simple\nServerSocket servidor = new ServerSocket(5000);\nSocket cliente = servidor.accept(); // Espera al cliente\nPrintWriter out = new PrintWriter(cliente.getOutputStream(), true);\nout.println("Hola desde el servidor!");`,
          practicas: [
            "Crea un chat simple donde un cliente envíe un mensaje al servidor y este le responda con el mismo mensaje en mayúsculas.",
            "Implementa un servidor que 'adivine' un número: el cliente envía números y el servidor responde 'más alto' o 'más bajo'."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Sockets Multihilo y Servidores Concurrentes",
        contenido: {
          metafora: "Un centro de llamadas: una recepcionista recibe todas las llamadas (ServerSocket) y las transfiere inmediatamente a un agente libre (Hilo) para que ella pueda recibir la siguiente llamada.",
          conceptos: "Un servidor básico solo puede atender a un cliente a la vez. Para manejar miles de conexiones simultáneas, el servidor debe crear un nuevo hilo para cada cliente que se conecte.",
          caracteristicas: [
            "Escalabilidad vertical.",
            "Aislamiento: si un cliente falla, no afecta a los demás.",
            "Uso de Thread Pools para no saturar el sistema."
          ],
          usoActual: "Caso Real: Los servidores de videojuegos como Fortnite. Un servidor central recibe a cientos de jugadores y asigna hilos/procesos para manejar la posición y acciones de cada uno simultáneamente.",
          ventajas: [
            "Capacidad de respuesta masiva.",
            "Eficiencia: el servidor no se detiene esperando a un cliente lento."
          ],
          desventajas: [
            "Consumo de RAM elevado por cada hilo creado.",
            "Complejidad en la gestión de recursos compartidos entre clientes."
          ],
          codigoJava: `// Servidor Multihilo\nwhile (true) {\n    Socket cliente = servidor.accept();\n    new Thread(new ManejadorCliente(cliente)).start();\n}`,
          practicas: [
            "Modifica tu chat de la sesión anterior para que el servidor pueda recibir a múltiples clientes al mismo tiempo.",
            "Crea un servidor de archivos donde varios clientes puedan solicitar la lista de archivos disponibles simultáneamente."
          ]
        }
      }
    ]
  },
  {
    numero: 8,
    rangoFecha: "27 ABR - 02 MAY",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Protocolo UDP y Datagramas",
        contenido: {
          metafora: "Enviar postales por correo: escribes el mensaje, lo lanzas al buzón y esperas que llegue. No sabes si llegó, ni en qué orden, pero es muy rápido y barato.",
          conceptos: "UDP (User Datagram Protocol) es un protocolo ligero, no orientado a la conexión, que envía paquetes llamados 'Datagramas'. A diferencia de TCP, no garantiza la entrega ni el orden, pero es extremadamente rápido. Es el protocolo de 'dispara y olvida'.",
          caracteristicas: [
            "Sin conexión: No hay handshake, se envía el dato directamente a la IP y puerto.",
            "Broadcast y Multicast: Capacidad de enviar un mensaje a muchos receptores a la vez (imposible en TCP estándar).",
            "Cabeceras mínimas: Solo 8 bytes de sobrecarga frente a los 20+ de TCP.",
            "DatagramPacket y DatagramSocket: Las clases de Java para manejar UDP."
          ],
          usoActual: "Caso Real: Streaming de video (Netflix/Youtube en vivo) y juegos online (Fortnite/League of Legends). En un juego, si se pierde el paquete que indica la posición de un enemigo hace 10ms, no importa recuperarlo, lo que importa es recibir la posición actual lo más rápido posible.",
          ventajas: [
            "Velocidad máxima: Ideal para aplicaciones sensibles a la latencia.",
            "Eficiencia: Menor consumo de recursos en el servidor y en la red."
          ],
          desventajas: [
            "Inseguridad de entrega: Los paquetes pueden perderse sin que el emisor lo sepa.",
            "Desorden: Los paquetes pueden llegar en cualquier orden, obligando a la app a reordenarlos si es necesario."
          ],
          codigoJava: `// Envío UDP\nDatagramSocket socket = new DatagramSocket();\nbyte[] buffer = "Mensaje rápido".getBytes();\nDatagramPacket paquete = new DatagramPacket(buffer, buffer.length, IP, 5000);\nsocket.send(paquete);`,
          practicas: [
            "Implementa un servidor de 'Hora del Sistema' usando UDP: el cliente envía cualquier mensaje y el servidor responde con la hora actual.",
            "Crea un programa que envíe coordenadas de mouse de una computadora a otra usando UDP."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Serialización de Objetos",
        contenido: {
          metafora: "Desarmar un mueble de IKEA para meterlo en una caja y enviarlo por correo, para que el receptor lo arme exactamente igual siguiendo las instrucciones.",
          conceptos: "La serialización es el proceso de aplanar un objeto de Java (con todo su estado y referencias) en una secuencia de bytes. Es vital para la persistencia y la comunicación distribuida. Aunque Java tiene su serialización nativa, hoy en día se prefieren formatos como JSON o Protocol Buffers (Protobuf) por ser más eficientes y compatibles con otros lenguajes.",
          caracteristicas: [
            "Interfaz Serializable: Una interfaz 'marcador' (sin métodos) que autoriza la serialización.",
            "Transient: Modificador para campos que NO deben guardarse (ej: contraseñas, conexiones a DB).",
            "Externalizable: Interfaz que da control total al programador sobre cómo se escribe y lee el objeto.",
            "Grafo de objetos: Si serializas un objeto que tiene otros objetos dentro, Java intenta serializar todo el árbol automáticamente."
          ],
          usoActual: "Caso Real: Guardado de estados en aplicaciones de Android o sesiones de usuario en servidores web. Cuando apagas tu celular, muchas apps serializan su estado actual para que al abrirse de nuevo parezca que nunca se cerraron.",
          ventajas: [
            "Facilidad de implementación para guardar estructuras de datos complejas.",
            "Estándar nativo de Java para comunicación RMI (Remote Method Invocation)."
          ],
          desventajas: [
            "Vulnerabilidades de seguridad: Deserializar datos de fuentes externas puede ejecutar código malicioso.",
            "Fragilidad: Si cambias un atributo de la clase, los archivos guardados anteriormente pueden dejar de funcionar (InvalidClassException)."
          ],
          codigoJava: `// Guardar objeto\nObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("user.ser"));\nout.writeObject(new Usuario("Nelson"));\n\n// Leer objeto\nObjectInputStream in = new ObjectInputStream(new FileInputStream("user.ser"));\nUsuario u = (Usuario) in.readObject();`,
          practicas: [
            "Crea una clase 'Configuracion' y serialízala en un archivo. Luego, cámbiale valores y verifica que al cargar el archivo recuperas los valores originales.",
            "Envía un objeto 'Mensaje' (con autor, fecha y texto) a través de un Socket TCP usando ObjectOutputStream."
          ]
        }
      }
    ]
  },
  {
    numero: 9,
    rangoFecha: "04 - 09 MAY",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Bases de Datos: JDBC y Conectividad",
        contenido: {
          metafora: "Un traductor universal: tu programa habla Java y la base de datos habla SQL. JDBC es el traductor que permite que ambos se entiendan sin importar si la base de datos es MySQL, Oracle o PostgreSQL.",
          conceptos: "JDBC (Java Database Connectivity) es la API estándar de Java para interactuar con bases de datos relacionales. Funciona como una capa de abstracción: tú escribes código Java y el 'Driver' específico se encarga de traducirlo al dialecto SQL de la base de datos (MySQL, PostgreSQL, Oracle). Un concepto avanzado es el 'Connection Pooling' (como HikariCP), que mantiene un conjunto de conexiones abiertas para reutilizarlas, evitando el costo de abrir y cerrar una conexión en cada petición.",
          caracteristicas: [
            "Drivers: Archivos .jar que implementan la interfaz JDBC para un motor específico.",
            "Connection: El canal de comunicación activo con la DB.",
            "Statement vs PreparedStatement: El segundo es pre-compilado y más seguro.",
            "ResultSet: Un cursor que permite iterar sobre las filas devueltas por una consulta.",
            "Metadata: Permite conocer la estructura de la tabla (nombres de columnas, tipos) en tiempo de ejecución."
          ],
          usoActual: "Caso Real: Sistemas bancarios y de inventarios. Cuando consultas tu saldo en un cajero automático, una aplicación Java usa JDBC para conectarse a una base de datos central, ejecutar un 'SELECT' y procesar el ResultSet para mostrarte el número exacto en pantalla.",
          ventajas: [
            "Universalidad: Funciona con prácticamente cualquier base de datos relacional del mercado.",
            "Control total: Permite escribir SQL optimizado a mano para consultas complejas.",
            "Estabilidad: Es una tecnología madura y extremadamente confiable."
          ],
          desventajas: [
            "Código repetitivo (Boilerplate): Requiere mucho código para abrir, manejar excepciones y cerrar recursos.",
            "Manejo manual de errores: Las SQLException pueden ser genéricas y difíciles de diagnosticar.",
            "No es orientado a objetos: Tienes que mapear manualmente las filas de la DB a objetos Java (POJOs)."
          ],
          codigoJava: `Connection con = DriverManager.getConnection("jdbc:mysql://localhost/db", "user", "pass");\nStatement stmt = con.createStatement();\nResultSet rs = stmt.executeQuery("SELECT * FROM usuarios");\nwhile(rs.next()) {\n    System.out.println(rs.getString("nombre"));\n}`,
          practicas: [
            "Configura una conexión a una base de datos local (MySQL o SQLite) y realiza una inserción de datos desde Java.",
            "Crea un programa que pida un ID al usuario y muestre los datos de ese registro desde la base de datos."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "PreparedStatement y Seguridad SQL",
        contenido: {
          metafora: "Un formulario con espacios en blanco: en lugar de escribir toda la carta a mano, usas una plantilla donde solo rellenas los datos específicos. Esto evita que alguien 'escriba' instrucciones maliciosas en los espacios.",
          conceptos: "PreparedStatement es una versión mejorada de Statement que pre-compila la consulta SQL en el servidor de la base de datos. Es la defensa número uno contra ataques de 'SQL Injection', donde un atacante intenta inyectar comandos SQL maliciosos a través de campos de texto. Al usar parámetros (?), el driver asegura que los datos se traten como valores literales y nunca como código ejecutable.",
          caracteristicas: [
            "Parámetros con signo de interrogación (?): Evitan la concatenación de strings peligrosa.",
            "Pre-compilación: El motor de la DB analiza el plan de ejecución una sola vez, mejorando el rendimiento en llamadas repetidas.",
            "Tipado fuerte: Métodos como setInt(), setString(), setDate() aseguran que el dato coincida con la columna.",
            "Batch Processing: Permite enviar múltiples inserciones en un solo viaje al servidor."
          ],
          usoActual: "Caso Real: Formularios de Login y Registro en cualquier aplicación web moderna. Se usa PreparedStatement para asegurar que si un usuario escribe algo como \"' OR '1'='1\" en el campo de contraseña, el sistema busque literalmente ese texto en lugar de saltarse la validación de seguridad.",
          ventajas: [
            "Seguridad robusta: Elimina casi por completo el riesgo de inyección SQL.",
            "Rendimiento: Más eficiente para ejecutar la misma consulta con diferentes datos miles de veces.",
            "Código más limpio: Evita el desorden de comillas y concatenaciones en el SQL."
          ],
          desventajas: [
            "Ligeramente más verboso para consultas que se ejecutan una sola vez.",
            "No permite parametrizar nombres de tablas o columnas (solo valores)."
          ],
          codigoJava: `String sql = "INSERT INTO productos (nombre, precio) VALUES (?, ?)";\nPreparedStatement pstmt = con.prepareStatement(sql);\npstmt.setString(1, "Teclado");\npstmt.setDouble(2, 25.50);\npstmt.executeUpdate();`,
          practicas: [
            "Refactoriza tu código de inserción de la sesión anterior para usar PreparedStatement.",
            "Crea un buscador de productos que use PreparedStatement para filtrar por nombre de forma segura."
          ]
        }
      }
    ]
  },
  {
    numero: 10,
    rangoFecha: "11 - 16 MAY",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Patrón DAO (Data Access Object)",
        contenido: {
          metafora: "Un cajero automático: tú no sabes cómo el banco guarda el dinero en sus bóvedas, solo interactúas con la interfaz del cajero para sacar o depositar. El cajero es el DAO.",
          conceptos: "El patrón DAO (Data Access Object) centraliza todas las llamadas a la base de datos en clases específicas. Su objetivo es ocultar los detalles de JDBC/SQL al resto de la aplicación. Un concepto relacionado es el 'DTO' (Data Transfer Object), que son objetos simples usados para mover datos entre el DAO y la capa de servicio o interfaz.",
          caracteristicas: [
            "Interfaz DAO: Define el contrato de qué se puede hacer (CRUD: Create, Read, Update, Delete).",
            "Implementación DAO: Contiene el código JDBC real. Puedes tener una implementación para MySQL y otra para archivos XML.",
            "Entidad (POJO): Clase Java simple que representa una fila de la tabla.",
            "Desacoplamiento: La lógica de negocio pide un 'Usuario' y no le importa si vino de un SELECT o de una API externa."
          ],
          usoActual: "Caso Real: Aplicaciones empresariales que necesitan ser 'agnósticas' a la base de datos. Si una empresa migra de Oracle a PostgreSQL para ahorrar costos, los desarrolladores solo crean una nueva implementación del DAO, y el 90% del código de la aplicación permanece intacto.",
          ventajas: [
            "Código organizado y fácil de mantener.",
            "Facilita las pruebas unitarias: puedes usar un DAO 'falso' (Mock) para probar la lógica sin una base de datos real.",
            "Reutilización: El mismo DAO puede ser usado por diferentes partes de la aplicación."
          ],
          desventajas: [
            "Aumenta la cantidad de archivos y clases en el proyecto.",
            "Puede parecer excesivo para aplicaciones muy pequeñas o prototipos rápidos."
          ],
          codigoJava: `public interface UsuarioDAO {\n    void insertar(Usuario u);\n    Usuario buscar(int id);\n}\n\npublic class UsuarioDAOImpl implements UsuarioDAO {\n    public void insertar(Usuario u) { /* SQL INSERT */ }\n}`,
          practicas: [
            "Implementa el patrón DAO para una entidad 'Libro' con operaciones de Crear y Listar.",
            "Crea una clase 'ConexionFactory' que gestione la conexión única a la base de datos para ser usada por tus DAOs."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Transacciones y Procedimientos Almacenados",
        contenido: {
          metafora: "Una transferencia bancaria: se resta dinero de tu cuenta Y se suma a la otra. Si algo falla en el medio, la transacción se deshace por completo para que el dinero no 'desaparezca'.",
          conceptos: "Una transacción es una unidad de trabajo lógica que debe cumplir con las propiedades ACID (Atomicidad, Consistencia, Aislamiento, Durabilidad). En Java, gestionamos transacciones desactivando el 'AutoCommit'. Los Procedimientos Almacenados son bloques de código SQL que residen en la DB, permitiendo ejecutar lógica compleja cerca de los datos para mejorar el rendimiento.",
          caracteristicas: [
            "Commit: Guarda todos los cambios permanentemente.",
            "Rollback: Revierte todos los cambios si ocurre un error, dejando la DB como estaba al inicio.",
            "Niveles de Aislamiento: Controlan cómo los cambios de una transacción son visibles para otras.",
            "CallableStatement: La interfaz de JDBC para ejecutar procedimientos almacenados y funciones de la DB."
          ],
          usoActual: "Caso Real: Sistemas de comercio electrónico (Amazon, eBay). Al comprar, el sistema debe: 1. Restar stock, 2. Crear orden, 3. Registrar pago. Si el paso 3 falla (tarjeta rechazada), la transacción hace Rollback y el stock vuelve a su valor original automáticamente, evitando inconsistencias graves.",
          ventajas: [
            "Integridad de datos absoluta: Nunca tendrás 'datos a medias'.",
            "Rendimiento: Los procedimientos almacenados reducen el tráfico de red al ejecutar múltiples pasos en el servidor de la DB."
          ],
          desventajas: [
            "Bloqueos (Locking): Las transacciones largas pueden bloquear filas o tablas, impidiendo que otros usuarios accedan a ellas.",
            "Portabilidad: Los procedimientos almacenados suelen usar lenguajes específicos (PL/SQL, T-SQL) difíciles de migrar entre motores."
          ],
          codigoJava: `con.setAutoCommit(false); // Iniciar transacción\ntry {\n    stmt1.executeUpdate();\n    stmt2.executeUpdate();\n    con.commit(); // Éxito total\n} catch (Exception e) {\n    con.rollback(); // Error, deshacer todo\n}`,
          practicas: [
            "Simula una transferencia entre dos cuentas bancarias usando transacciones JDBC.",
            "Investiga cómo llamar a un procedimiento almacenado simple desde Java usando CallableStatement."
          ]
        }
      }
    ]
  },
  {
    numero: 11,
    rangoFecha: "18 - 23 MAY",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Desarrollo Web: HTTP y Servlets",
        contenido: {
          metafora: "Un servicio de mensajería: el cliente envía un sobre con una petición (Request), el cartero (HTTP) lo lleva al edificio (Servidor), y el recepcionista (Servlet) lee la carta y envía una respuesta (Response).",
          conceptos: "HTTP es el protocolo de 'petición-respuesta' que mueve la web. Los Servlets son el corazón del desarrollo web en Java; son clases que actúan como controladores para recibir peticiones (HttpServletRequest) y generar respuestas (HttpServletResponse). Funcionan dentro de un 'Contenedor de Servlets' como Apache Tomcat, que gestiona el ciclo de vida y los hilos de ejecución.",
          caracteristicas: [
            "Métodos HTTP: doGet() para consultas, doPost() para envíos de datos, doPut() y doDelete().",
            "Ciclo de Vida: init() (configuración), service() (atención de peticiones), destroy() (limpieza).",
            "Manejo de Sesiones: HttpSession permite recordar al usuario entre diferentes páginas.",
            "Filtros: Clases que interceptan peticiones antes de llegar al Servlet (útil para seguridad o logs).",
            "Anotación @WebServlet: Permite mapear URLs a clases sin usar archivos XML complejos."
          ],
          usoActual: "Caso Real: Sistemas de gestión interna de grandes corporaciones o bancos. Aunque la interfaz sea moderna, por debajo suelen correr Servlets que procesan miles de transacciones de forma segura y estable. También son la base sobre la que se construyen frameworks como Spring MVC.",
          ventajas: [
            "Rendimiento: Son extremadamente rápidos al ser código Java compilado.",
            "Estándar: Cualquier servidor de aplicaciones Java (Tomcat, JBoss, GlassFish) los soporta.",
            "Acceso total: Tienes control absoluto sobre las cabeceras HTTP y el flujo de datos."
          ],
          desventajas: [
            "Mezcla de código: Escribir HTML dentro de Java (out.println) es una mala práctica que dificulta el mantenimiento.",
            "Verbocidad: Requiere mucho código manual para tareas que frameworks modernos automatizan."
          ],
          codigoJava: `@WebServlet("/hola")\npublic class HolaServlet extends HttpServlet {\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) {\n        resp.getWriter().println("<h1>Hola Mundo Web!</h1>");\n    }\n}`,
          practicas: [
            "Crea un Servlet que reciba un nombre por parámetro URL (ej: ?nombre=Juan) y lo salude en la página.",
            "Implementa un formulario HTML simple que envíe datos a un Servlet mediante el método POST."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "JSP (JavaServer Pages) y JSTL",
        contenido: {
          metafora: "Una plantilla de Word con campos combinados: tienes el diseño fijo (HTML) y solo insertas pequeñas etiquetas de Java donde quieres que aparezcan los datos variables.",
          conceptos: "JSP permite crear contenido web dinámico mezclando HTML con código Java. Es la capa de 'Vista' en el patrón MVC. Un concepto clave es que el servidor convierte cada JSP en un Servlet la primera vez que se accede a él. JSTL (JavaServer Pages Standard Tag Library) es una colección de etiquetas que eliminan la necesidad de escribir código Java directo (<% %>) en el HTML, promoviendo un diseño más limpio.",
          caracteristicas: [
            "Expresion Language (EL): Permite acceder a datos de objetos Java usando una sintaxis simple: \${usuario.email}.",
            "Etiquetas JSTL: <c:if>, <c:forEach>, <c:choose> para lógica de presentación sin Java.",
            "Directivas: <%@ page ... %> para configurar importaciones y tipos de contenido.",
            "Ámbitos (Scopes): Page, Request, Session y Application para guardar datos con diferentes tiempos de vida."
          ],
          usoActual: "Caso Real: Portales de noticias o intranets corporativas que necesitan generar páginas complejas con datos de usuario, menús dinámicos y listas de artículos, manteniendo una estructura de diseño HTML estándar.",
          ventajas: [
            "Familiaridad: Es muy parecido a PHP o ASP, fácil de entender para desarrolladores web.",
            "Separación de roles: Los diseñadores pueden trabajar en el HTML/CSS mientras los programadores se enfocan en los datos.",
            "Integración nativa con el ecosistema Java EE."
          ],
          desventajas: [
            "Riesgo de 'Código Espagueti': Es muy fácil caer en la tentación de poner lógica de negocio pesada dentro del JSP.",
            "Depuración difícil: Los errores en un JSP a veces generan trazas de error de Servlets generados que son difíciles de leer."
          ],
          codigoJava: `<!-- Ejemplo JSP con JSTL -->\n<c:forEach var="item" items="\${listaProductos}">\n    <li>\${item.nombre} - \${item.precio}</li>\n</c:forEach>`,
          practicas: [
            "Crea un JSP que muestre una tabla con los números del 1 al 10 usando un bucle.",
            "Implementa un sistema donde un Servlet envíe una lista de objetos a un JSP para ser mostrados."
          ]
        }
      }
    ]
  },
  {
    numero: 12,
    rangoFecha: "25 - 30 MAY",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Servicios Web REST y JSON",
        contenido: {
          metafora: "Un menú de restaurante internacional: no importa qué idioma hables, los platos tienen números y descripciones estándar (JSON) que cualquier persona en el mundo puede entender y pedir.",
          conceptos: "REST (Representational State Transfer) es un estilo arquitectónico para sistemas distribuidos. Se basa en recursos identificados por URLs y el uso de métodos HTTP (GET, POST, PUT, DELETE) para realizar acciones. JSON (JavaScript Object Notation) es el formato de texto estándar para el intercambio de estos datos, valorado por ser legible para humanos y fácil de procesar para máquinas.",
          caracteristicas: [
            "Stateless (Sin estado): El servidor no guarda información del cliente entre peticiones; cada una debe llevar todo lo necesario (ej: un Token).",
            "Semántica HTTP: GET para lectura, POST para creación, PUT para actualización total, PATCH para parcial, DELETE para borrado.",
            "Códigos de Estado: 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), 500 (Server Error).",
            "MIME Types: Generalmente 'application/json' para la comunicación moderna."
          ],
          usoActual: "Caso Real: La integración entre aplicaciones. Cuando usas 'Login con Google' en una app, o cuando ves el clima en tu celular, tu dispositivo está haciendo peticiones REST a servidores remotos y recibiendo JSONs con la información necesaria.",
          ventajas: [
            "Interoperabilidad: Un backend en Java puede servir datos a un frontend en React, una app en Swift y un script en Python simultáneamente.",
            "Escalabilidad: Al ser stateless, es muy fácil añadir más servidores para manejar el tráfico.",
            "Ligereza: JSON consume mucho menos ancho de banda que formatos antiguos como XML."
          ],
          desventajas: [
            "Seguridad: Al no tener estado, requiere implementar mecanismos como JWT (JSON Web Tokens) u OAuth2.",
            "Over-fetching: A veces el JSON trae más datos de los que necesitas (solucionado parcialmente por tecnologías como GraphQL)."
          ],
          codigoJava: `// Ejemplo de JSON en Java (usando Jackson o Gson)\nString json = "{\\"nombre\\":\\"Nelson\\",\\"edad\\":30}";\nUsuario u = mapper.readValue(json, Usuario.class);`,
          practicas: [
            "Crea una clase Java y conviértela a una cadena JSON usando una librería como Gson.",
            "Diseña las URLs de una API REST para un sistema de 'Tareas' (Listar, Crear, Borrar)."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Introducción a Spring Boot",
        contenido: {
          metafora: "Un auto de lujo con piloto automático: ya viene con todo configurado (servidor, base de datos, seguridad) para que tú solo te preocupes por decidir a dónde quieres ir.",
          conceptos: "Spring Boot es una extensión del framework Spring que simplifica radicalmente el desarrollo. Su lema es 'Convención sobre Configuración': el framework asume configuraciones predeterminadas para que puedas empezar a programar de inmediato. Incluye un servidor web embebido (Tomcat), por lo que no necesitas instalar nada externo para correr tu app.",
          caracteristicas: [
            "Inyección de Dependencias (@Autowired): Spring gestiona la creación y vida de tus objetos.",
            "Starters: Dependencias 'todo en uno' (ej: spring-boot-starter-web incluye todo para crear una API).",
            "Spring Data JPA: Permite interactuar con bases de datos usando interfaces sin escribir SQL manual.",
            "Actuator: Herramientas integradas para monitorear la salud y métricas de tu aplicación en producción.",
            "Anotaciones potentes: @SpringBootApplication, @RestController, @Service, @Repository."
          ],
          usoActual: "Caso Real: La mayoría de los sistemas de 'Backend' modernos en empresas como Uber, LinkedIn o bancos digitales. Permite crear 'Microservicios': pequeñas aplicaciones independientes que se comunican entre sí para formar un sistema gigante y escalable.",
          ventajas: [
            "Productividad: Puedes tener una API funcional en menos de 5 minutos.",
            "Ecosistema: Integración fácil con seguridad (Spring Security), mensajería (Kafka), nube (Spring Cloud).",
            "Comunidad: Es el framework más usado en el mundo Java profesional."
          ],
          desventajas: [
            "Magia Negra: A veces es difícil entender qué está pasando por debajo debido a tanta autoconfiguración.",
            "Peso: El archivo final (.jar) puede ser grande porque incluye todas las librerías y el servidor.",
            "Consumo de RAM: Requiere más memoria inicial que una aplicación Java plana."
          ],
          codigoJava: `@RestController\npublic class ApiController {\n    @GetMapping("/api/saludo")\n    public String hola() { return "Hola desde Spring Boot!"; }\n}`,
          practicas: [
            "Investiga cómo crear un proyecto básico de Spring Boot usando 'Spring Initializr'.",
            "Crea un controlador simple con una ruta que devuelva un objeto en formato JSON automáticamente."
          ]
        }
      }
    ]
  },
  {
    numero: 13,
    rangoFecha: "01 - 06 JUN",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Pruebas Unitarias con JUnit",
        contenido: {
          metafora: "Un control de calidad en una fábrica: antes de armar el auto completo, pruebas el motor, luego las luces y luego los frenos por separado para asegurar que cada pieza funcione perfecto.",
          conceptos: "JUnit 5 es el estándar de la industria para Pruebas Unitarias en Java. Una prueba unitaria verifica que una pequeña pieza de código (un método) funcione exactamente como se espera, de forma aislada. El Ciclo de Vida de una prueba incluye configuraciones previas (@BeforeEach) y limpiezas posteriores (@AfterEach) para asegurar que cada test corra en un ambiente 'limpio'.",
          caracteristicas: [
            "Aserciones (Assertions): Métodos como assertEquals(), assertTrue(), assertThrows() que validan el resultado.",
            "Anotaciones: @Test marca el método, @DisplayName da un nombre legible, @Disabled salta un test.",
            "Pruebas Parametrizadas: Permiten correr el mismo test con múltiples juegos de datos automáticamente.",
            "Test Suite: Agrupación de múltiples clases de prueba para ejecutarlas juntas."
          ],
          usoActual: "Caso Real: Sistemas de misión crítica (médicos, aeroespaciales, financieros). Antes de subir una nueva versión de una app bancaria, se corren miles de tests de JUnit automáticamente. Si un solo test falla (ej: el cálculo de intereses da un centavo menos), el despliegue se detiene de inmediato.",
          ventajas: [
            "Confianza: Puedes refactorizar código viejo sabiendo que los tests te avisarán si rompes algo.",
            "Documentación viva: Los tests explican cómo debe comportarse el código mejor que cualquier manual.",
            "Ahorro de tiempo: Detectar un error en desarrollo con JUnit cuesta centavos; detectarlo en producción puede costar millones."
          ],
          desventajas: [
            "Tiempo inicial: Escribir buenos tests toma tiempo extra al principio del desarrollo.",
            "Mantenimiento: Si cambias la lógica del negocio, también debes actualizar los tests correspondientes."
          ],
          codigoJava: `@Test\nvoid testSuma() {\n    Calculadora calc = new Calculadora();\n    assertEquals(5, calc.sumar(2, 3));\n}`,
          practicas: [
            "Escribe pruebas unitarias para un método que valide si un correo electrónico es correcto.",
            "Crea una clase 'Conversor' (Celsius a Fahrenheit) y escribe pruebas para valores positivos, negativos y cero."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Mocking y Pruebas de Integración",
        contenido: {
          metafora: "Un simulador de vuelo: no necesitas un avión real ni estar en el aire para entrenar al piloto. Usas una cabina falsa (Mock) que reacciona igual que la real.",
          conceptos: "Mockito es una librería que permite crear 'Mocks' (objetos falsos) para simular el comportamiento de dependencias complejas (como una base de datos o una API externa). Esto permite probar una clase de forma totalmente aislada. El concepto de 'Stubbing' consiste en decirle al Mock: 'cuando te llamen con este parámetro, responde esto'.",
          caracteristicas: [
            "Mocking: Crear una instancia falsa de una interfaz o clase sin lógica real.",
            "Verification: Comprobar que un método fue llamado (ej: verify(emailService).send(...)).",
            "Argument Matchers: Permiten validar llamadas con cualquier valor o valores específicos (anyString(), eq(10)).",
            "Spying: Envolver un objeto real para rastrear sus llamadas pero manteniendo su lógica original."
          ],
          usoActual: "Caso Real: Probar un proceso de registro de usuarios sin enviar correos reales ni guardar en la DB. Usas Mockito para simular que el 'EmailService' funcionó y que el 'UserRepository' guardó el dato, permitiéndote probar solo la lógica de validación del registro.",
          ventajas: [
            "Velocidad: Los tests con mocks son mil veces más rápidos porque no acceden a disco ni red.",
            "Aislamiento: Si el test falla, sabes que es culpa de la clase que estás probando, no de la base de datos.",
            "Simulación de errores: Puedes forzar a un mock a lanzar una excepción para ver cómo reacciona tu código."
          ],
          desventajas: [
            "Sobrecarga de configuración: Configurar demasiados mocks puede hacer que el test sea difícil de leer.",
            "Fragilidad: Si cambias mucho la estructura interna, los tests basados en mocks detallados pueden romperse fácilmente."
          ],
          codigoJava: `// Ejemplo con Mockito\nUsuarioDAO mockDao = mock(UsuarioDAO.class);\nwhen(mockDao.buscar(1)).thenReturn(new Usuario("Nelson"));\n\nUsuarioService service = new UsuarioService(mockDao);\nassertEquals("Nelson", service.getNombre(1));`,
          practicas: [
            "Usa Mockito para simular un servicio de clima que devuelva 'Soleado' y prueba la lógica de tu app que recomienda usar bloqueador.",
            "Investiga la diferencia entre un 'Stub' y un 'Mock'."
          ]
        }
      }
    ]
  },
  {
    numero: 14,
    rangoFecha: "08 - 13 JUN",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Gestión de Proyectos: Maven y Gradle",
        contenido: {
          metafora: "Un asistente de cocina: tú le das la receta y él se encarga de comprar todos los ingredientes, picarlos y tener todo listo para que tú solo empieces a cocinar.",
          conceptos: "Maven y Gradle son herramientas de automatización de construcción. Gestionan las librerías externas (dependencias), compilan el código, corren las pruebas y generan el archivo final (.jar o .war). Maven usa un archivo XML (pom.xml) con una estructura rígida, mientras que Gradle usa un lenguaje de script (Groovy o Kotlin) que ofrece más flexibilidad.",
          caracteristicas: [
            "Dependency Management: Descarga automática de librerías desde repositorios centrales (Maven Central).",
            "Build Lifecycle: Fases estandarizadas como clean, compile, test, package, install, deploy.",
            "Transitive Dependencies: Si tu librería necesita otra, Maven la descarga por ti automáticamente.",
            "Plugins: Permiten extender las capacidades (ej: generar reportes de cobertura de tests)."
          ],
          usoActual: "Caso Real: Cualquier proyecto moderno de Java. Nadie descarga archivos .jar manualmente hoy en día; simplemente añades una línea al archivo de configuración y Maven lo hace por ti, asegurando que todos los desarrolladores del equipo usen exactamente la misma versión de cada librería.",
          ventajas: [
            "Estandarización absoluta del proyecto.",
            "Manejo sencillo de versiones y conflictos de librerías.",
            "Facilita la integración con herramientas de CI/CD."
          ],
          desventajas: [
            "Los archivos de configuración pueden volverse muy grandes y complejos.",
            "Requiere conexión a internet para la primera descarga de dependencias.",
            "Curva de aprendizaje para entender el ciclo de vida y los plugins."
          ],
          codigoJava: `<!-- Dependencia en Maven -->\n<dependency>\n    <groupId>com.google.code.gson</groupId>\n    <artifactId>gson</artifactId>\n    <version>2.10.1</version>\n</dependency>`,
          practicas: [
            "Crea un proyecto Maven simple y añade la dependencia de JUnit.",
            "Investiga qué es el 'Maven Central Repository' y busca 3 librerías populares."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "CI/CD y Despliegue (Cloud)",
        contenido: {
          metafora: "Una línea de ensamblaje robótica: cada vez que pones una pieza nueva, los robots la sueldan, la pintan, la prueban y si todo está bien, el auto sale solo de la fábrica hacia la tienda.",
          conceptos: "CI (Integración Continua) y CD (Despliegue Continuo) es la práctica de automatizar todo el proceso desde que escribes el código hasta que el usuario lo usa en internet. Docker permite empaquetar tu aplicación con todas sus dependencias (servidor, base de datos, configuración) en un 'Contenedor' que corre igual en cualquier computadora o servidor de la nube.",
          caracteristicas: [
            "Pipelines: Pasos automáticos definidos en archivos YAML (ej: GitHub Actions).",
            "Docker Image: Un molde de tu aplicación lista para ejecutarse.",
            "Cloud Deployment: Subir la app a servicios como AWS, Azure, Google Cloud o Heroku.",
            "Infraestructura como Código (IaC): Definir servidores y redes usando archivos de texto."
          ],
          usoActual: "Caso Real: Netflix o Spotify despliegan código cientos de veces al día. Gracias a CI/CD, cuando un programador termina una mejora, los sistemas automáticos la prueban y la suben a la nube sin intervención humana, asegurando que el servicio nunca se detenga.",
          ventajas: [
            "Detección de errores inmediata: Si un cambio rompe algo, el pipeline falla y avisa al equipo.",
            "Lanzamiento de funciones mucho más rápido y seguro.",
            "Portabilidad: Con Docker, 'en mi máquina funciona' deja de ser un problema."
          ],
          desventajas: [
            "Configurar los pipelines requiere conocimientos de DevOps y seguridad.",
            "Costo de servidores de automatización y almacenamiento de imágenes Docker."
          ],
          codigoJava: `# Ejemplo simple de GitHub Action (YAML)\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Build with Maven\n        run: mvn package`,
          practicas: [
            "Investiga qué es Docker y por qué es tan importante para desplegar aplicaciones Java.",
            "Busca un tutorial de cómo desplegar una aplicación Java simple en Heroku o Render."
          ]
        }
      }
    ]
  },
  {
    numero: 15,
    rangoFecha: "15 - 20 JUN",
    sesiones: [
      {
        dia: 'Lunes',
        tema: "Seguridad en Aplicaciones Java",
        contenido: {
          metafora: "Un guardaespaldas para tu código: revisa quién entra, qué trae en las manos y se asegura de que nadie entre a las habitaciones prohibidas.",
          conceptos: "La seguridad informática en Java implica proteger la aplicación contra ataques comunes definidos por OWASP (Open Web Application Security Project). Esto incluye protegerse contra Inyecciones, XSS (Cross-Site Scripting), y asegurar que solo los usuarios autorizados accedan a los datos mediante protocolos como OAuth2 o JWT (JSON Web Tokens).",
          caracteristicas: [
            "Autenticación (¿Quién eres?) vs Autorización (¿Qué puedes hacer?).",
            "Cifrado de datos: Uso de algoritmos como AES para datos sensibles y BCrypt para contraseñas.",
            "HTTPS: Cifrado de la comunicación entre el cliente y el servidor.",
            "Sanitización: Limpiar las entradas del usuario para evitar ataques de inyección."
          ],
          usoActual: "Caso Real: Aplicaciones de banca móvil. Usan cifrado de grado militar, tokens que expiran cada pocos minutos y validaciones de identidad multifactor (MFA) para asegurar que, aunque alguien robe tu señal de Wi-Fi, no pueda entrar a tu cuenta ni ver tus transacciones.",
          ventajas: [
            "Protección de la reputación y los datos de los usuarios.",
            "Cumplimiento de leyes internacionales de privacidad (GDPR, LGPD).",
            "Prevención de pérdidas financieras por fraudes o hackeos."
          ],
          desventajas: [
            "La seguridad absoluta no existe; es una carrera constante contra nuevos ataques.",
            "Añade complejidad al desarrollo y puede afectar ligeramente el rendimiento debido al cifrado constante."
          ],
          codigoJava: `// Ejemplo de Hashing de contraseña (BCrypt)\nString hashed = BCrypt.hashpw(password, BCrypt.gensalt());\nif (BCrypt.checkpw(candidate, hashed)) { /* Login OK */ }`,
          practicas: [
            "Investiga qué es el 'OWASP Top 10' y cómo afecta a las aplicaciones Java.",
            "Implementa un método que cifre un texto usando el algoritmo AES."
          ]
        }
      },
      {
        dia: 'Miércoles',
        tema: "Revisiones Finales y Mejores Prácticas",
        contenido: {
          metafora: "El pulido final de un diamante: quitas las asperezas, limpias las manchas y te aseguras de que brille desde cualquier ángulo antes de entregarlo.",
          conceptos: "El Clean Code (Código Limpio) y las mejores prácticas (SOLID, DRY, KISS) aseguran que tu código no solo funcione, sino que sea una obra de arte fácil de leer, entender y mantener por otros humanos. Un código profesional es aquel que puede ser heredado por otro programador sin necesidad de largas explicaciones.",
          caracteristicas: [
            "Nombres significativos: Variables y métodos que explican su propósito sin necesidad de comentarios.",
            "Funciones pequeñas: Cada método debe hacer una sola cosa y hacerla bien (Single Responsibility).",
            "Comentarios de calidad: Solo cuando el 'por qué' no es obvio desde el código mismo.",
            "Refactorización constante: Mejorar el código existente sin cambiar su comportamiento externo."
          ],
          usoActual: "Caso Real: Proyectos de código abierto (Open Source) como el Kernel de Linux o el propio Spring Framework. Miles de personas colaboran en ellos porque el código sigue estándares tan claros que cualquiera puede entenderlo rápidamente y contribuir sin romper nada.",
          ventajas: [
            "Orgullo profesional y reducción de la deuda técnica.",
            "Mantenimiento sin dolor: Corregir un error en código limpio toma minutos, en código sucio puede tomar días.",
            "Facilita el trabajo en equipo y las revisiones de código (Code Reviews)."
          ],
          desventajas: [
            "Requiere disciplina constante y un cambio de mentalidad hacia la calidad sobre la velocidad.",
            "Puede parecer más lento al principio mientras se piensa en la mejor estructura."
          ],
          codigoJava: `// Mal: void p(int a, int b) { ... }\n// Bien: void procesarPago(int monto, int idUsuario) { ... }`,
          practicas: [
            "Toma un código antiguo tuyo y aplícale técnicas de 'Refactorización' para que sea más legible.",
            "Realiza una revisión de código (Code Review) a un compañero y busca formas de mejorar su lógica."
          ]
        }
      }
    ]
  },
  {
    numero: 16,
    rangoFecha: "22 - 27 JUN",
    esEspecial: true,
    notaEspecial: "Presentación de Proyectos Finales - Demostración de competencias adquiridas.",
    sesiones: []
  },
  {
    numero: 17,
    rangoFecha: "29 JUN - 04 JUL",
    esEspecial: true,
    notaEspecial: "Examen Final / Entrega de Documentación Técnica.",
    sesiones: []
  },
  {
    numero: 18,
    rangoFecha: "06 - 11 JUL",
    esEspecial: true,
    notaEspecial: "Cierre de Actas y Entrega de Notas Finales.",
    sesiones: []
  }
];
