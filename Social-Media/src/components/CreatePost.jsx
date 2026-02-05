const Form=()=>{
return (
    <form  className="create-post">
  <div class="mb-3">
    <label for="title" class="form-label">
      Title
      </label>
    <input type="text" class="form-control" id="title" aria-describedby="emailHelp"/>
    
  </div>

   <div class="mb-3">
    <label for="body" class="form-label">
      Post Content
      </label>
    <textarea class="form-control" id="body" aria-describedby="emailHelp"/>
    
  </div>

   <div class="mb-3">
    <label for="tags" class="form-label">
      Tags
      </label>
    <input type="text" class="form-control" id="tag" aria-describedby="emailHelp"/>
    
  </div>

  
  
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
);

};
export default Form;