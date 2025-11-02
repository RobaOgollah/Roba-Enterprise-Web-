<?php
if(isset($_POST["form"])){
    $pass=$_POST['pass'];
    $pass2=$_POST['pass2'];

    if(empty($pass)){
        $error_msg['pass']="Password is required";
    }if{
        empty((pass2)){
            $error_msg['pass2']="Confirm Password is required";
        }
        if($pass != $pass2){
            $error_msg["pass3"]= "Password don't match";
        }
        $connect =mysqli_connect("localhost", "root","","user_validation");
        if(!$connect){
            echo mysqli_connect_error();
        }
        (!$error_msg){
            $query = "INSERT INTO validation(pass) VALUES('".$pass."')";
            if(mysql_query($connect, $query)){
                $succ= "Insert Successful";
            }
            else{
                $fail ="Insert fail";
            }
        }
    }
}
?>


<?php
if(isset(($error_msg['pass']))){
    echo $error_msg
}
if(isset(($error_msg['pass']))){
    echo $error_msg
}
if(isset(($error_msg['pass']))){
    echo $error_msg
}
?>
<?php
if(isset($succ)){
    echo $succ;
}
if(isset($sfail)){
    echo $sfail;