import {List, Stack} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import { useEffect, useState } from "react";
import type { FAQItem } from "../helpers/types";
import Accordion from "../components/Accordion";
import { faqData } from "../mocks/faq.mock";
const FAQPage = ()=>{

    const [faq, setFaq] = useState<FAQItem[]>([]);


    useEffect(()=>{

        setFaq(faqData);
    }, []);


    
    const styles = {
        mainContentContainer: {
            marginInline: "auto",
            width: 'auto',
        },
        rightContainer: {
            overflowY: 'scroll',
            overflowX: 'hidden',
            height: '95vh',
            width: '90vw'
        },
        faqContainer: {
            marginTop: '4rem',
        }
    }
    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack sx={styles.rightContainer}>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Frequently asked questions" />
                    <Stack sx={styles.faqContainer} spacing={1}>
                    </Stack>
                    <List>
                        {
                            faq.map((item, index)=> <Accordion key={index} datas={item} /> )
                        }
                    </List>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default FAQPage;