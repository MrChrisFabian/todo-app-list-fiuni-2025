# Lab 9 - Todo List 
> Christopher Fabián Mendoza López, 2025
## Part 1
Las mejoras elegidas para ser aplicadas al proyecto son las siguientes:
- Guarda las tareas en localStorage para que no se borren al recargar.
- Separa la app en al menos dos componentes: **TaskList** y **TaskInput**.
- Agrega un contador de tareas pendientes.

Elegí estos items pensando en mejorar la experiencia del usuario al mismo tiempo que practico mis habilidades de desarrollo con React al manejar componentes.
## Part 2 
La mejora a utilizar serian los useEffect y el Custom Hook ya que me parece se complementan de buena manera con la idea de utilizar local storage para almacenar las taks asi no perderlas al recargar la pagina.
- useEffect + Custom Hook
    - Crea un custom hook llamado useLocalStorage
    - Úsalo para persistir las tareas
    - Explica en el README cómo funciona
## Desarrollo 
Iniciamos por separar en dos componentes el App para poder trabajar de manera mas comoda, una vez teniendo separados en Dos componentes que son llamados desde App decidi iniciar el proceso de creación del hook, decidi separar totalmente la logica de los componentes, para esto conecte con el localstorage utilizando sus metodos, pero no modifique demasiado los metodos ya proveidos, simplemente sincronizo el valor de task segun es modificado automaticamente utilizando un useeffect
Finalmente hago la llamada del useLocalStorage desde App para mantener en el mismo context para mantener sincronizado el estado de Task que debe ser compartido entre ambos componentes pasandoles como props los metodos y valores necesarios para su funcionamiento, he de decir que este no fue mi primera manera de intentar resolver el problema de sincronización de los valores de tasks una vez son ingresados originalmene llamaba al hook desde cada componente pero creo que esta es una solución suficientemente buena para la situación actual.
