<?php
$map=array('pid_283305'=>'/Home/','pid_283304'=>'/Services/','pid_283303'=>'/Rapid-Hook/','pid_283302'=>'/Projects/','pid_294154'=>'/Projects/Oryx-Crushers-June-2015/','pid_294155'=>'/Projects/Assmang-Ltd-April-May-2016/','pid_283306'=>'/Events/','pid_294156'=>'/Events/Swiss-South-Africa-Technology-Entrepreneurship-Programme-3-5-June-2015/','pid_294157'=>'/Events/Engineering-Community-Conference-2016-17-March-2016/','pid_294158'=>'/Events/CAxMan-2-May-2016/','pid_294161'=>'/Events/World-Manufacturing-Forum-2016-3-4-May-2016/','pid_294162'=>'/Events/Electra-Mining-Africa-2016-12-16-September-2016/','pid_283301'=>'/Contact/');
$key=preg_replace('/^\/([^\/]*).*/', '$1', $_SERVER["PATH_INFO"]);
if(isset($map[$key])){
  header('Location: '.$map[$key]);
}else{
  header('Location: /');
}
?>