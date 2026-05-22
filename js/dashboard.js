async function loadEmployees(){

    const { data, error } = await supabaseClient
    .from('employees')
    .select('*');

    console.log(data);

}

loadEmployees();