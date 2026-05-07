import {
    Box,
    Button,
    Card,
    CardBody,
    CardHeader,
    CardRoot,
    CardTitle,
    Center,
    Image,
    Input,
    Text,
} from "@chakra-ui/react";

import logo from "../assets/hero.png"


const Login = () => {
    return (<>
    <Box
    backgroundColor="red"
    width="100dvw"
    height="100dvh"
    display="flex"
    flexDirection="row"
    justifyContent="center"
    alignItems="center"

    
    
    >
        <CardRoot>
            <CardHeader>
                <CardTitle>
                    <Center>
                        <Image src={logo} width="100px" />
                    </Center>
                    <Text textAlign="center" >
                        my inventory
                    </Text>
                </CardTitle>
                <CardBody gapY="10px">
                    <Input type="text" placeholder="username"/>
                    <Input type="password" placeholder="Password"/>
                    <Button backgroundColor="teal" color="white" borderRadius="10px" >
                        <Text>Login</Text>
                    </Button>
                </CardBody>
            </CardHeader>
        </CardRoot>
    
    
    </Box>
    </>);
}

export default Login