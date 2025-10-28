let tasks = [
    {
        "title":"قراءة كتاب",
        "date":"11/1/2025",
        "isDone":false
    },
    {
        "title":" مذاكرة الرياضيات",
        "date":"11/2/2025",
        "isDone":false
    },
    {
        "title":" أنهاء مشروع جافا سكربت ",
        "date":"11/3/2025",
        "isDone":false
    }
    ,
    {
        "title":" حل تحديات    ",
        "date":"11/4/2025",
        "isDone":false
    }
            ]
        function getTasksFromStorg(){

        let retrivedTasks= JSON.parse(localStorage.getItem('tasks'))
        tasks = retrivedTasks ?? []
        }
        getTasksFromStorg()

        /*    جزئية المشروع الاساسي  */
            function fillTasksInThePage(){
            document.getElementById("tasks").innerHTML=""
            let index=0
            for(task of tasks){
                let content = `
                            <div class="task ${task.isDone ? 'done':'' }">
                                <!--// Task Info //-->
                                <div style=" width:70%;">
                                    <h2> ${task.title}</h2>
                                    <div>
                                        <i class="fa-solid fa-calendar-days"></i>
                                        <span>${task.date}</span>
                                    </div>
                                </div>
                                <!--// Task Info //-->

                                <!--// Task Action //-->
                                <div style=" width:20%; display:flex;justify-content:space-between;align-items:center;">
                                    <button onclick="deleteTask(${index})" class="circular" style="background-color:rgb(114,0,0);color:white">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>
                                    ${task.isDone ? /*      شرط العبارة اذا كانت صحيحة  */ 
                                    `
                                        <button onclick="toggleTaskCompletion(${index})" class="circular" style="background-color:rgb(118,0,101);color:white">
                                    <i class="fa-solid fa-cancel"></i>
                                    </button>
                                    `
                                        :   /*      شرط العبارة اذا كانت خاطئة  */ 
                                    `
                                    <button onclick="toggleTaskCompletion(${index})" class="circular" style="background-color:rgb(0,150,30);color:white">
                                    <i class="fa-solid fa-check"></i>
                                    </button>
                                    `
                                    }
                                    <button onclick="editeTask(${index})" class="circular" style="background-color:rgba(0,16,197,0.692);color:white"><i class="fa-solid fa-pencil"></i></button>
                                </div>
                                <!--// Task Action //-->
                            </div>
                            `
                            index++
                            document.getElementById("tasks").innerHTML += content
            }
            }
                fillTasksInThePage()
/* عمل زر اضافة المهام */ 
    
        document.getElementById("btn-add").addEventListener("click",function(){
            let now= new Date()
            let date = now.getDate() + "/" + (now.getMonth() +1)+ "/" +now.getFullYear()
            let taskName=  prompt("الرجاء ادخال المهمة ")
            let taskObj= {
                "title":taskName ,
                "date":date,
                "isDone":false 
            }   
            tasks.push(taskObj)
            tasksStorg()
            

            fillTasksInThePage()
                        })
            /* حذف المهام */ 
        function deleteTask(index){
            let isConfirm = confirm("هل انت متأكد من حذف مهمة : "+ tasks[index].title+"?")
            if (isConfirm) {
                tasks.splice(index,1)
                tasksStorg()
                    fillTasksInThePage()
            }   
            
        }
        /* جزئية التعديل في المشروع */        
        function editeTask(index){
        let task=tasks[index]
        let newTaskTitle= prompt("الرجاء ادخال عنوان المهمة الجديدة ",task.title)
            task.title=newTaskTitle
            tasksStorg()
            fillTasksInThePage()
        }
        /*    تحديد المهام المنجزة باللون الاخضر */
        function toggleTaskCompletion(index){
            let task=tasks[index]
            task.isDone = !task.isDone
            tasksStorg()
            fillTasksInThePage()
        }
        //============تخزين البيانات================
        function tasksStorg(){
            let tasksString=JSON.stringify(tasks)
            localStorage.setItem('tasks',tasksString)
        }