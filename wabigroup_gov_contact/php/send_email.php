<?php
if(!empty($_POST["send"])) {
	$firstName = $_POST["fname"];
	$lastName = $_POST["lname"];
  $userEmail = $_POST["email"];
	$subjectname = $_POST["subjectname"];
	$userMessage = $_POST["message"];
	$toEmail = "info-us@wabigroupllc.com";
  
	$mailHeaders = "First Name: " . $firstName .
	"\r\n Last Name: ". $lastName  . 
	"\r\n Email: ". $userEmail  . 
	"\r\n Subject: ". $subjectname  . 
	"\r\n Message: " . $userMessage . "\r\n";

	if(mail($toEmail, $subjectname, $mailHeaders)) {
	    $message = "Your contact information is received successfully.";
        header('Location: ../thank_you.html');
	}
}
?>

<?php if (! empty($message)) {?>
      <div class='success'>
        <strong><?php echo $message; ?>	</strong>
      </div>
<?php } ?>