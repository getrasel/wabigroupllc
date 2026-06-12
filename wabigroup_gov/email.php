
<?php
   if (isset($_POST['send'])) {
    $fnameForm=$_POST['fname'];
    $lnameForm=$_POST['lname'];
    $emailForm=$_POST['email'];
    $subjectForm=$_POST['subjectname'];
    $messageForm=$_POST['message'];  
 
    $message=file_get_contents("email.html");

    $variables= array(

        "{{fname}}" => $fnameForm,
        "{{lname}}" => $lnameForm,
        "{{email}}" => $emailForm,
        "{{subjectname}}" => $subjectForm,
        "{{message}}" => $messageForm

        );

    foreach($variables as $key => $value){
       $message= str_replace($key, $value, $message);
     }

    //  info-us@wabigroupllc.com

    $to = "info-us@wabigroupllc.com";
    $subject = $subjectForm;

    $headers = NULL;
    $headers .= "Content-type: text/html; charset=iso-8859-1\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    
    $email=mail($to,$subject,$message,$headers);

    if($email == true){
          echo "<script>alert('Message Sent Successfully!');</script>";
        echo "<script>location='contact.html'</script>";
    }
    else{
         echo "<script>alert('Something Went Wrong!');</script>";
        echo "<script>location='contact.html'</script>";
    }
   }    
?>