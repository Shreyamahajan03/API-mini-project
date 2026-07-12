Identifying APIs for To-Do List App
Objective
The objective of this assignment is to identify and design the RESTful APIs required for a To-Do List application. These APIs will allow users to perform Create, Read, Update, and Delete (CRUD) operations on tasks.

API 1: Add a New Task
→ Creates a new task.
Endpoint:   /API/ tasks
HTTP Method: POST
The POST method is used because it creates a new resource. 
API 2: Get the tasks
→ Retrieves all tasks.
Endpoint:  /API/ tasks
HTTP Method: GET
The GET method is used to retrieve data without modifying it. 
API 3: Get single tasks
Retrieves one task using its unique ID.
Endpoint: /api/tasks/{id}
HTTP Method: GET
API 4: Update tasks
Endpoint: /api/tasks/{id}
HTTP Method: PUT
API 5: Delete tasks
Deletes a task.
Endpoint: /api/tasks/{id}
HTTP Method: DELETE
How These APIs Work
The frontend sends HTTP requests to the backend whenever a user performs an action in the To-Do List application.
When a user creates a task, the frontend sends a POST request.
To display all tasks, it sends a GET request.
To view one task, it sends a GET request with the task ID.
To edit a task, it sends a PUT request.
To mark a task as completed, it sends a PATCH request.
To remove a task, it sends a DELETE request.

Conclusion
The proposed APIs follow RESTful design principles by using appropriate HTTP methods and resource-based endpoints. Together, they provide complete CRUD functionality for a To-Do List application and form a scalable foundation for future implementation.
