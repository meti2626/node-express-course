const getAllTasks = (req, res) => {
    res.send('All Items from controller'); 
}
const createTask = (req, res) => {
     res.json(req.body);
}
const getTask = (req,res) => {
   res.json({id: req.params.id});
}
const updateTask = (req,res) => {
    res.send('Update Task');a
}
const deleteTask = (req, res) => {
    res.send('Delete Task');
}  
module.exports = 
{   
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
    getTask
    
}

